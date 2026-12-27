const assert = require("node:assert/strict");
const { test, beforeEach, afterEach } = require("node:test");
const http = require("node:http");

const handler = require("../api/medical-intake.js");
const server = require("../server.js");

const realFetch = globalThis.fetch;
const realError = console.error;
const realModel = process.env.GEMINI_MODEL;
const realKeys = ["Gemini_Api", "GEMINI_API", "GEMINI_API_KEY"].map((name) => [name, process.env[name]]);
let googleCalls;
let logged;

const verdict = { understood_symptoms: ["chest pressure"], concepts: ["chest_pressure"], recommended_specialty: "Cardiology", urgency: "emergency", red_flags: ["chest_pressure"], confidence: 0.9, reason: "Possible heart attack" };
const googleReply = (text) => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }));

function mockGoogle(reply) {
  globalThis.fetch = async (url, options) => {
    googleCalls.push({ url: String(url), options });
    return reply();
  };
}

beforeEach(() => {
  googleCalls = [];
  logged = [];
  console.error = (...args) => logged.push(args.join(" "));
  delete process.env.GEMINI_MODEL;
  process.env.Gemini_Api = "test-key";
  mockGoogle(() => googleReply(JSON.stringify(verdict)));
});

afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
  if (realModel === undefined) delete process.env.GEMINI_MODEL;
  else process.env.GEMINI_MODEL = realModel;
  for (const [name, value] of realKeys) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

async function callApi(body, ip = "192.0.2.1") {
  const result = { headers: {} };
  const res = {
    setHeader: (name, value) => { result.headers[name] = value; },
    status(code) { result.status = code; return res; },
    json(value) { result.body = value; },
  };
  await handler({ method: "POST", body, headers: { "x-forwarded-for": ip }, on(event, done) { if (event === "data") done(JSON.stringify(body)); if (event === "end") done(); } }, res);
  return result;
}

function callLocalServer(body) {
  return new Promise((resolve, reject) => {
    server.listen(0, "127.0.0.1", () => {
      const req = http.request({ host: "127.0.0.1", port: server.address().port, path: "/api/medical-intake", method: "POST" }, (res) => {
        let text = "";
        res.on("data", (chunk) => { text += chunk; });
        res.on("end", () => {
          server.close(() => resolve({ status: res.statusCode, body: JSON.parse(text) }));
          server.closeAllConnections();
        });
      });
      req.on("error", reject);
      req.end(body);
    });
  });
}

function assertGoogleRequest({ url, options }, model = "gemini-3.5-flash-lite") {
  assert.ok(url.endsWith(`/models/${model}:generateContent`), url);
  assert.equal(options.headers["x-goog-api-key"], "test-key");
}

test("the deployed API uses a supported model and keeps the key out of the address", async () => {
  const result = await callApi({ symptoms: "pressure behind breastbone" });
  assert.equal(result.status, 200);
  assert.equal(result.body.urgency, "emergency");
  assert.equal(result.body.source, "gemini");
  assertGoogleRequest(googleCalls[0]);
});

test("the local server uses the same supported model", async () => {
  const result = await callLocalServer(JSON.stringify({ symptoms: "pressure behind breastbone" }));
  assert.equal(result.status, 200);
  assert.equal(result.body.urgency, "emergency");
  assertGoogleRequest(googleCalls[0]);
});

test("GEMINI_MODEL can replace a retired model without a code change", async () => {
  process.env.GEMINI_MODEL = "gemini-next";
  await callApi({ symptoms: "tooth pain" });
  assertGoogleRequest(googleCalls[0], "gemini-next");
});

test("a Gemini failure is logged but its details are not sent to the visitor", async () => {
  mockGoogle(() => new Response("model retired: internal detail", { status: 404 }));
  const result = await callApi({ symptoms: "private symptom words" });
  assert.equal(result.status, 502);
  assert.deepEqual(result.body, { error: "Medical parser failed." });
  assert.match(logged.join("\n"), /404/);
  assert.doesNotMatch(logged.join("\n"), /private symptom words|test-key/);
});

test("a garbled Gemini reply returns a clean error", async () => {
  mockGoogle(() => googleReply("not json"));
  assert.equal((await callApi({ symptoms: "tooth pain" })).status, 502);
  mockGoogle(() => googleReply("null"));
  assert.equal((await callApi({ symptoms: "tooth pain" })).status, 502);
});

for (const body of [null, "text", 5]) {
  test(`a request body of ${JSON.stringify(body)} is rejected without crashing`, async () => {
    const result = await callApi(body);
    assert.equal(result.status, 400);
    assert.equal(googleCalls.length, 0);
  });
}

test("the local server rejects a null body without crashing", async () => {
  assert.equal((await callLocalServer("null")).status, 400);
});

const tooth = { symptoms: "tooth pain" };

async function callTimes(count, ip) {
  const statuses = [];
  for (let index = 0; index < count; index += 1) statuses.push((await callApi(tooth, typeof ip === "function" ? ip(index) : ip)).status);
  return statuses;
}

test("one address gets 20 requests a minute, then a 429 that never reaches Google", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() + 10 * 60_000 });
  assert.deepEqual([...new Set(await callTimes(20, "198.51.100.1"))], [200]);
  const blocked = await callApi(tooth, "198.51.100.1");
  assert.equal(blocked.status, 429);
  assert.deepEqual(blocked.body, { error: "Too many requests. Please try again shortly." });
  assert.ok(Number(blocked.headers["Retry-After"]) >= 1 && Number(blocked.headers["Retry-After"]) <= 60);
  assert.equal(googleCalls.length, 20);
  assert.equal((await callApi(tooth, "198.51.100.2")).status, 200, "other visitors are unaffected");
  t.mock.timers.tick(60_000);
  assert.equal((await callApi(tooth, "198.51.100.1")).status, 200, "the limit resets after a minute");
});

test("many addresses together are capped at 100 requests a minute", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() + 20 * 60_000 });
  const statuses = await callTimes(101, (index) => `203.0.113.${index}`);
  assert.equal(statuses.filter((status) => status === 200).length, 100);
  assert.equal(statuses.at(-1), 429);
});

test("rejected input does not use up a visitor's requests", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() + 30 * 60_000 });
  for (let index = 0; index < 25; index += 1) await callApi({}, "198.51.100.3");
  assert.equal((await callApi(tooth, "198.51.100.3")).status, 200);
});

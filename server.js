const http = require("http");
const fs = require("fs");
const path = require("path");
const { execFileSync, spawn } = require("child_process");
const securityHeaders = require("./security-headers.json");
const { callGeminiMedicalParser, readJsonBody, sanitizeMedicalIntake } = require("./api/medical-intake.js");

const root = __dirname;
const port = Number(process.env.PORT || 4173);
let localIntakeWorker = null;
let localIntakeReady = null;
let localIntakeBuffer = "";
const localIntakeQueue = [];

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    ...securityHeaders,
    "Content-Type": type,
    "Cache-Control": "no-store",
  });
  res.end(body);
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "POST" && url.pathname === "/api/medical-intake") {
    await handleMedicalIntake(req, res);
    return;
  }
  if (req.method === "GET" && url.pathname === "/api/config.js") {
    sendConfig(req, res);
    return;
  }
  serveFile(req, res, url);
}

function serveFile(req, res, parsedUrl) {
  let pathname = decodeURIComponent(parsedUrl.pathname);

  if (pathname === "/") pathname = "/index.html";

  if (pathname === "/config.js") {
    sendConfig(req, res);
    return;
  }

  const filePath = path.resolve(root, `.${pathname}`);
  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      send(res, 404, "Not found");
      return;
    }

    send(res, 200, data, contentTypes[path.extname(filePath)] || "application/octet-stream");
  });
}

function sendConfig(req, res) {
  const key = getMapsApiKey();
  send(
    res,
    200,
    `window.CAREMATCH_CONFIG = ${JSON.stringify({ mapsApiKey: key })};`,
    "application/javascript; charset=utf-8",
  );
}

function getMapsApiKey() {
  return getEnvSecret(["Maps_api", "MAPS_API"]);
}

function getGeminiApiKey() {
  return getEnvSecret(["Gemini_Api", "GEMINI_API", "GEMINI_API_KEY"]);
}

function getEnvSecret(names) {
  const inherited = names.map((name) => process.env[name]).find(Boolean);
  if (inherited) return inherited;
  if (process.platform !== "win32") return "";

  const command = names
    .flatMap((name) => [
      `[Environment]::GetEnvironmentVariable('${name}','User')`,
      `[Environment]::GetEnvironmentVariable('${name}','Machine')`,
    ])
    .join("; ");
  try {
    return execFileSync("powershell.exe", ["-NoProfile", "-Command", command], {
      encoding: "utf8",
      windowsHide: true,
    })
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find(Boolean) || "";
  } catch {
    return "";
  }
}

async function handleMedicalIntake(req, res) {
  const key = getGeminiApiKey();
  let payload;
  try {
    payload = await readJsonBody(req);
  } catch (error) {
    send(res, 400, JSON.stringify({ error: error.message }), "application/json; charset=utf-8");
    return;
  }

  const symptoms = String(payload?.symptoms || "").trim().slice(0, 2000);
  if (symptoms.length < 3) {
    send(res, 400, JSON.stringify({ error: "Symptoms are required." }), "application/json; charset=utf-8");
    return;
  }

  let geminiError = "";
  if (key) {
    try {
      const result = await callGeminiMedicalParser(key, symptoms);
      send(res, 200, JSON.stringify(result), "application/json; charset=utf-8");
      return;
    } catch (error) {
      geminiError = error.message;
      console.error(`Gemini medical parser failed: ${geminiError}`);
    }
  }

  try {
    const result = await callLocalMedicalParser(symptoms);
    send(
      res,
      200,
      JSON.stringify({
        ...result,
        fallback_reason: key ? "Gemini unavailable." : "Gemini_Api is not configured on the server.",
      }),
      "application/json; charset=utf-8",
    );
  } catch (error) {
    console.error(`Local medical parser failed: ${error.message}`);
    send(res, 502, JSON.stringify({ error: "Medical parser failed." }), "application/json; charset=utf-8");
  }
}

function ensureLocalIntakeWorker() {
  if (localIntakeWorker && !localIntakeWorker.killed) return localIntakeReady;

  localIntakeBuffer = "";
  try {
    localIntakeWorker = spawn("python", [path.join(root, "tools", "local-medical-intake-worker.py")], {
      cwd: root,
      windowsHide: true,
      stdio: ["pipe", "pipe", "pipe"],
    });
  } catch (error) {
    localIntakeWorker = null;
    localIntakeReady = Promise.reject(error);
    return localIntakeReady;
  }

  localIntakeReady = new Promise((resolve, reject) => {
    const startupTimer = setTimeout(() => reject(new Error("Local model worker startup timed out.")), 30000);
    localIntakeWorker.stdout.on("data", (chunk) => {
      localIntakeBuffer += chunk.toString();
      let newlineIndex = localIntakeBuffer.indexOf("\n");
      while (newlineIndex >= 0) {
        const line = localIntakeBuffer.slice(0, newlineIndex).trim();
        localIntakeBuffer = localIntakeBuffer.slice(newlineIndex + 1);
        if (line) handleLocalWorkerLine(line, resolve, startupTimer);
        newlineIndex = localIntakeBuffer.indexOf("\n");
      }
    });
    localIntakeWorker.stderr.on("data", (chunk) => {
      console.log(`Local intake worker: ${chunk.toString().trim()}`);
    });
    localIntakeWorker.on("exit", () => {
      localIntakeWorker = null;
      while (localIntakeQueue.length) {
        localIntakeQueue.shift().reject(new Error("Local intake worker exited."));
      }
    });
    localIntakeWorker.on("error", (error) => {
      localIntakeWorker = null;
      while (localIntakeQueue.length) {
        localIntakeQueue.shift().reject(error);
      }
      reject(error);
    });
  });

  return localIntakeReady;
}

function handleLocalWorkerLine(line, readyResolve, startupTimer) {
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    return;
  }
  if (message.ready) {
    clearTimeout(startupTimer);
    readyResolve();
    return;
  }
  const pending = localIntakeQueue.shift();
  if (!pending) return;
  if (message.error) pending.reject(new Error(message.error));
  else pending.resolve(sanitizeMedicalIntake(message));
}

async function callLocalMedicalParser(symptoms) {
  await ensureLocalIntakeWorker();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Local model worker request timed out."));
    }, 12000);
    localIntakeQueue.push({
      resolve: (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      reject: (error) => {
        clearTimeout(timer);
        reject(error);
      },
    });
    localIntakeWorker.stdin.write(`${JSON.stringify({ symptoms })}\n`);
  });
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    send(res, 500, `Server error: ${error.message}`);
  });
});

if (require.main === module) server.listen(port, () => {
  console.log(`CareMatch India running at http://localhost:${port}`);
  if (!getMapsApiKey()) {
    console.log("Maps_api is not set. Live Google Places mode will be disabled.");
  }
  if (!getGeminiApiKey()) {
    console.log("Gemini_Api is not set. Medical language parser will use local routing only.");
  }
  ensureLocalIntakeWorker()
    .then(() => console.log("Local Hugging Face medical parser is ready."))
    .catch((error) => console.log(`Local Hugging Face medical parser unavailable: ${error.message}`));
});

module.exports = server;

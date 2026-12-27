const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function loadApp(maps = {}, options = {}) {
  const elements = new Map();
  const scripts = [];
  const storage = new Map(Object.entries(options.storage || {}));
  const defaults = { severity: "4", distancePreference: "nearby", location: "near me", sortProviders: "fit" };
  const element = (id) => {
    if (!elements.has(id)) elements.set(id, {
      value: defaults[id] || "", innerHTML: "", textContent: "", style: {},
      classList: { add() {}, remove() {}, contains() { return false; } },
      addEventListener() {}, reset() {},
    });
    return elements.get(id);
  };
  const context = {
    document: { getElementById: element, createElement: () => ({ style: {} }), body: { appendChild() {} }, head: { appendChild: (script) => scripts.push(script) } },
    window: { CAREMATCH_CONFIG: options.config || {}, google: { maps }, setTimeout, clearTimeout },
    google: { maps },
    navigator: {},
    localStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: (key) => storage.delete(key) },
    console,
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(process.env.APP_SOURCE_PATH || path.join(root, "app.js"), "utf8"), context);
  return { context, element, scripts, storage };
}

test("a rotated deployed Maps key replaces cached keys and is not saved in assessments", () => {
  const { context, element, storage } = loadApp({}, {
    config: { mapsApiKey: "new-deployed-browser-key" },
    storage: {
      "carematch:mapsApiKey": "old-cached-key",
      "carematch:lastAssessment": JSON.stringify({ mapsApiKey: "old-assessment-key", categoryId: "dental" }),
    },
  });
  assert.equal(element("mapsApiKey").value, "new-deployed-browser-key");
  assert.equal(storage.has("carematch:mapsApiKey"), false);
  assert.equal(Object.hasOwn(JSON.parse(storage.get("carematch:lastAssessment")), "mapsApiKey"), false);
  assert.equal(Object.hasOwn(context.assessmentSnapshot(), "mapsApiKey"), false);
});

test("removing the deployed Maps key cannot revive an old cached key", () => {
  const { element, storage } = loadApp({}, { storage: { "carematch:mapsApiKey": "old-cached-key" } });
  assert.equal(element("mapsApiKey").value, "");
  assert.equal(storage.has("carematch:mapsApiKey"), false);
});

const origin = { label: "Hyderabad", coords: { lat: 17.4, lng: 78.4 } };
const route = { baseQuery: "dentist", query: "dentist Hyderabad India", specialty: "Dentistry", level: "soon", title: "Dentist", cost: "Rs. 700", fitRank: 10 };
function fixturePlace(overrides = {}) {
  return {
    id: "clinic-123", displayName: "Sample Dental Clinic", formattedAddress: "Hyderabad, India",
    addressComponents: [{ shortText: "IN", types: ["country"] }],
    location: { lat: () => 17.41, lng: () => 78.41 }, types: ["dentist"], rating: 4.5, userRatingCount: 25,
    ...overrides,
  };
}

test("Places uses the current request schema, preserves exact-place links and excludes foreign/closed providers", async () => {
  let request;
  const maps = {
    places: { Place: { searchByText: async (value) => {
      request = value;
      return { places: [fixturePlace(), fixturePlace({ id: "foreign", addressComponents: [{ shortText: "US", types: ["country"] }] }), fixturePlace({ id: "closed", businessStatus: "CLOSED_PERMANENTLY" })] };
    } } }, Geocoder: function () {},
  };
  const { context } = loadApp(maps);
  context.setupPlacesService();
  const results = await context.textSearchPlaces(route, origin);
  assert.equal(request.textQuery, "dentist");
  assert.equal(request.region, "in");
  assert.equal(request.locationBias.center.lat, origin.coords.lat);
  assert.ok(request.fields.includes("displayName"));
  assert.ok(!request.fields.includes("*"));
  assert.equal(results.length, 1);
  assert.equal(results[0].name, "Sample Dental Clinic");
  assert.equal(results[0].reviews, 25);
  assert.equal(results[0].openNow, "Hours unknown");
  const mapUrl = new URL(results[0].mapsUrl);
  assert.equal(mapUrl.searchParams.get("query_place_id"), "clinic-123");
  assert.match(mapUrl.searchParams.get("query"), /Sample Dental Clinic.*Hyderabad/);
  assert.equal(new URL(results[0].directionsUrl).searchParams.get("destination_place_id"), "clinic-123");
});

test("Places permission failures reach the fallback handler", async () => {
  const { context } = loadApp({ places: { Place: { searchByText: async () => { throw new Error("API denied"); } } }, Geocoder: function () {} });
  context.setupPlacesService();
  await assert.rejects(context.textSearchPlaces(route, null), /API denied/);
});

test("Routes uses the modern matrix response and sorts driving distances", async () => {
  let request;
  const { context } = loadApp({ importLibrary: async (name) => {
    assert.equal(name, "routes");
    return { RouteMatrix: { computeRouteMatrix: async (value) => {
      request = value;
      return { matrix: { rows: [{ items: [{ condition: "ROUTE_EXISTS", distanceMeters: 5000 }, { condition: "ROUTE_EXISTS", distanceMeters: 1200 }] }] } };
    } } };
  } });
  const places = [{ id: "far", coords: { lat: 17.42, lng: 78.42 } }, { id: "near", coords: { lat: 17.41, lng: 78.41 } }];
  const sorted = await context.sortPlacesByDistance(places, origin);
  assert.equal(request.travelMode, "DRIVING");
  assert.equal(request.origins[0].lat, origin.coords.lat);
  assert.deepEqual(Array.from(sorted, (place) => place.id), ["near", "far"]);
  assert.equal(sorted[0].distanceText, "1.2 km driving");
});

test("Routes failure keeps providers with clearly approximate distances", async () => {
  const { context } = loadApp({ importLibrary: async () => { throw new Error("Routes unavailable"); } });
  const sorted = await context.sortPlacesByDistance([{ id: "clinic", coords: { lat: 17.41, lng: 78.41 } }], origin);
  assert.equal(sorted.length, 1);
  assert.match(sorted[0].distanceText, /^about /);
  assert.match(sorted[0].distanceNote, /straight-line/);
});

test("near me does not get sent to the geocoder as an address", async () => {
  let called = false;
  const { context } = loadApp({ places: { Place: {} }, Geocoder: function () { this.geocode = () => { called = true; }; } });
  context.setupPlacesService();
  assert.equal(await context.resolveSearchOrigin(), null);
  assert.equal(called, false);
});

test("Google Maps loader requests asynchronous loading and initializes its callback", async () => {
  const { context, scripts } = loadApp();
  const ready = context.ensureGoogleMaps("test-browser-key");
  assert.equal(new URL(scripts[0].src).searchParams.get("loading"), "async");
  context.google.maps.places = { Place: {} };
  context.google.maps.Geocoder = function () {};
  context.window.__carematchMapsReady();
  await ready;
});

test("deployed and local responses share security headers, and all referenced static files exist", async (t) => {
  const headers = require("../security-headers.json");
  const vercel = require("../vercel.json");
  assert.ok(!vercel.headers, "Legacy routes must contain the headers themselves");
  for (const [name, value] of Object.entries(headers)) assert.equal(vercel.routes[0].headers[name], value);
  assert.equal(vercel.routes[0].continue, true);
  const csp = headers["Content-Security-Policy"];
  assert.match(csp, /frame-ancestors 'none'/);
  assert.ok(!csp.split("script-src ")[1].split(";")[0].includes("'unsafe-inline'"));

  const server = require("../server.js");
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => { server.close(resolve); server.closeAllConnections(); }));
  const base = `http://127.0.0.1:${server.address().port}`;
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(!/<script\b[^>]*>\s*\S[^<]*<\/script>/i.test(html), "CSP must not block an inline bootstrap script");
  const sources = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map((match) => match[1]).filter((url) => !url.includes(":") && !url.startsWith("/api/"));
  for (const url of ["/", "/favicon.ico", "/favicon.svg", ...sources]) {
    const response = await fetch(new URL(url, `${base}/`));
    assert.equal(response.status, 200, `Missing public asset: ${url}`);
    for (const [name, value] of Object.entries(headers)) assert.equal(response.headers.get(name), value, `${name} on ${url}`);
    await response.arrayBuffer();
  }
  const icon = await fetch(`${base}/favicon.ico`);
  assert.match(icon.headers.get("content-type"), /image\/x-icon/);
  const missing = await fetch(`${base}/missing-test-resource`);
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get("x-content-type-options"), "nosniff");
});

test("search and social tags describe the current homepage", () => {
  const site = "https://carematch-india.vercel.app/";
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const head = html.split("</head>")[0];
  const meta = (name) => {
    const tags = [...head.matchAll(new RegExp(`<meta\\s+(?:name|property)="${name}"\\s+content="([^"]*)"`, "g"))];
    assert.equal(tags.length, 1, `expected one ${name} tag`);
    return tags[0][1];
  };
  const title = head.match(/<title>([^<]*)<\/title>/)[1];
  assert.equal(head.match(/<link rel="canonical" href="([^"]*)"/)[1], site);
  assert.equal(meta("og:url"), site);
  assert.equal(meta("og:title"), title);
  assert.equal(meta("twitter:title"), title);
  assert.ok(meta("description").length >= 70 && meta("description").length <= 160);
  for (const name of ["description", "og:description", "twitter:description"]) assert.match(meta(name), /not a diagnosis/i);
  assert.equal(meta("og:image"), meta("twitter:image"));
  assert.ok(meta("og:image:alt").includes(html.match(/<h1 id="symptomTitle"[^>]*>([^<]*)</)[1]), "the preview must show the current greeting");
  const image = path.join(root, new URL(meta("og:image")).pathname);
  assert.ok(fs.statSync(image).size < 300_000, "link previews need a small image");
});

test("robots.txt and sitemap.xml are served and point to the live homepage", async (t) => {
  const server = require("../server.js");
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => { server.close(resolve); server.closeAllConnections(); }));
  const base = `http://127.0.0.1:${server.address().port}`;
  const robots = await fetch(`${base}/robots.txt`);
  assert.match(robots.headers.get("content-type"), /text\/plain/);
  const robotsText = await robots.text();
  assert.match(robotsText, /Disallow: \/api\//);
  assert.match(robotsText, /Sitemap: https:\/\/carematch-india\.vercel\.app\/sitemap\.xml/);
  const sitemap = await fetch(`${base}/sitemap.xml`);
  assert.match(sitemap.headers.get("content-type"), /application\/xml/);
  assert.match(await sitemap.text(), /<loc>https:\/\/carematch-india\.vercel\.app\/<\/loc>/);
});

test("a refused Maps key shows the backup search links instead of loading forever", async () => {
  const { context, element } = loadApp({ places: { Place: { searchByText: () => new Promise(() => {}) } }, Geocoder: function () {} }, { config: { mapsApiKey: "refused-key" } });
  element("symptomInput").value = "tooth pain";
  context.startGuidedQa();
  context.renderResults(context.assess());
  assert.match(element("providerList").innerHTML, /loading-row/);
  context.window.gm_authFailure();
  await new Promise((resolve) => setImmediate(resolve));
  assert.doesNotMatch(element("providerList").innerHTML, /loading-row/);
  assert.match(element("providerList").innerHTML, /provider-card/);
});

test("a silent Maps service gives up after a time limit", async () => {
  const { context } = loadApp();
  await assert.rejects(context.withTimeLimit(new Promise(() => {}), 5), /too long/);
  assert.equal(await context.withTimeLimit(Promise.resolve("ok"), 5), "ok");
});

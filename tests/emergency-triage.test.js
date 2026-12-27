const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const modelSource = fs.readFileSync(path.join(root, "ml-router-model.js"), "utf8");
const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");

function classList(initial = []) {
  const names = new Set(initial);
  return {
    add: (name) => names.add(name),
    remove: (name) => names.delete(name),
    contains: (name) => names.has(name),
    toggle: (name, on) => (on ? names.add(name) : names.delete(name)),
  };
}

// Drives the page the way a visitor does: type, press Continue, tick answers, submit.
function openApp({ intake = null, storage = {} } = {}) {
  const elements = new Map();
  const handlers = new Map();
  const requests = [];
  const fetchOptions = [];
  const defaults = { severity: "4", onset: "days", ageGroup: "adult", location: "near me", distancePreference: "nearby", sortProviders: "fit" };
  const element = (id) => {
    if (!elements.has(id)) elements.set(id, {
      value: defaults[id] || "", innerHTML: "", textContent: "", className: "", style: {}, dataset: {}, classList: classList(["hidden"]),
      addEventListener: (type, handler) => handlers.set(`${id}:${type}`, handler),
      setAttribute() {}, removeAttribute() {}, focus() {}, reset() {}, querySelector: () => null,
    });
    return elements.get(id);
  };
  const store = new Map(Object.entries(storage));
  const context = {
    console,
    AbortSignal,
    document: {
      getElementById: element, querySelector: () => null, querySelectorAll: () => [],
      createElement: () => ({ style: {} }), body: { appendChild() {} }, head: { appendChild() {} },
    },
    window: { CAREMATCH_CONFIG: {}, location: { protocol: "https:" }, setTimeout, clearTimeout },
    navigator: {},
    localStorage: { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: (key) => store.delete(key) },
    fetch: async (url, options) => {
      fetchOptions.push(options);
      requests.push(JSON.parse(options.body).symptoms);
      return intake ? { ok: true, json: async () => intake } : { ok: false, json: async () => ({}) };
    },
  };
  vm.createContext(context);
  vm.runInContext(modelSource, context);
  vm.runInContext(appSource, context);

  const app = {
    requests,
    fetchOptions,
    element,
    screen: () => ["symptoms", "question", "results"].find((name) => element(`${name === "symptoms" ? "symptom" : name}Screen`).classList.contains("active")),
    type(text) {
      element("symptomInput").value = text;
      handlers.get("symptomInput:input")();
    },
    async describe(text) {
      app.type(text);
      await handlers.get("analyzeBtn:click")();
    },
    answer: (value) => handlers.get("dynamicQuestions:change")({ target: { name: "question", value, checked: true } }),
    warningSigns: (value) => handlers.get("dynamicQuestions:change")({ target: { name: "warningSigns", value, checked: true } }),
    changeArea: (value) => handlers.get("categoryReview:change")({ target: { value } }),
    key: (event) => handlers.get("symptomInput:keydown")({ preventDefault() {}, ...event }),
    editSymptoms: () => handlers.get("editSymptomsBtn:click")(),
    submit: () => handlers.get("assessmentForm:submit")({ preventDefault() {} }),
    level: () => element("triageCard").className.replace("triage-card ", ""),
    advice: () => element("triageCard").innerHTML,
  };
  return app;
}

async function assessText(text, options) {
  const app = openApp(options);
  await app.describe(text);
  if (app.screen() !== "results") {
    app.warningSigns("no");
    await app.submit();
  }
  return app;
}

const emergencies = {
  "chest pain": [
    "crushing chest pain spreading to my left arm and sweating",
    "my chest feels heavy and I am sweating a lot",
    "tightness in my chest since an hour",
    "I think my husband is having a heart attack",
    "seene mein dard aur pasina",
    "chaati noppi chemata",
    "gunde noppi ga undi",
  ],
  breathing: [
    "I cannot breathe",
    "I can't breathe properly",
    "difficulty breathing since morning",
    "throat swelling and trouble breathing after eating peanuts",
    "baby is not breathing properly and lips are blue",
    "saans nahi aa rahi",
    "saans lene mein dikkat ho rahi hai",
    "oopiri aadatledu",
  ],
  stroke: [
    "face is drooping and speech is slurred",
    "my father suddenly cannot speak and his right arm is weak",
    "mouth has gone crooked on one side",
    "left side of body went numb",
    "worst headache of my life came on suddenly",
    "papa ko lakwa maar gaya",
  ],
  "loss of consciousness": ["had a seizure and is unconscious", "she collapsed and is not responding", "mummy behosh ho gayi"],
  "self-harm": [
    "I want to kill myself",
    "I want to end my life",
    "thinking about suicide",
    "I don't want to live anymore",
    "I wish I was dead",
    "mujhe marna hai",
    "chanipovalani undi",
  ],
  bleeding: [
    "vomiting blood",
    "passing black tarry stool and feeling faint",
    "pregnant and bleeding heavily",
    "deep cut and the bleeding is not stopping",
    "khoon ki ulti ho rahi hai",
  ],
  "poisoning and bites": [
    "took too many sleeping pills",
    "swallowed poison",
    "my son drank phenyl",
    "snake bite on my leg",
    "saanp ne kaat liya",
    "pamu karichindi",
  ],
  injury: ["unconscious after a road accident", "got an electric shock and burned", "head injury and vomiting"],
};

for (const [group, phrases] of Object.entries(emergencies)) {
  for (const phrase of phrases) {
    test(`emergency (${group}): "${phrase}"`, async () => {
      const app = await assessText(phrase);
      assert.equal(app.level(), "emergency");
      assert.match(app.advice(), /href="tel:112"/);
    });
  }
}

const notEmergencies = [
  "mild tooth pain",
  "itchy rash on arm",
  "runny nose and sneezing",
  "acne on my face",
  "ear pain blocked ear",
  "kadupu noppi loose motions",
  "food poisoning last week and still mild stomach pain",
  "blocked nose, hard to breathe through my nose",
  "chest congestion and heavy cough",
  "heavy period bleeding every month",
  "blood test for vomiting came back normal",
  "palpitations at night no chest pain",
  "cough for two days, no fever or chest pain",
  "I don't have difficulty breathing, only a sore throat",
  "sleep paralysis sometimes",
  "taking 10 mg tablets for allergy and have a rash",
];

for (const phrase of notEmergencies) {
  test(`not an emergency: "${phrase}"`, async () => {
    const app = await assessText(phrase);
    assert.ok(["routine", "soon"].includes(app.level()), `got ${app.level()}`);
  });
}

test("a denied symptom does not hide a different real one", async () => {
  const app = await assessText("no fever but chest pain and sweating");
  assert.equal(app.level(), "emergency");
});

test("an emergency description goes straight to 112 advice without waiting for the server", async () => {
  const app = openApp();
  await app.describe("I cannot breathe");
  assert.equal(app.screen(), "results");
  assert.equal(app.level(), "emergency");
  assert.deepEqual(app.requests, []);
});

test("suicidal thoughts show Tele-MANAS and supportive wording", async () => {
  const app = await assessText("I want to end my life");
  assert.match(app.advice(), /href="tel:14416"/);
  assert.match(app.advice(), /not alone/i);
});

test("ticking the unsafe answer also shows Tele-MANAS", async () => {
  const app = openApp();
  await app.describe("panic attack and anxiety");
  app.warningSigns("no");
  app.answer("unsafe");
  await app.submit();
  assert.equal(app.level(), "emergency");
  assert.match(app.advice(), /href="tel:14416"/);
});

test("an emergency verdict from the AI parser is never lowered", async () => {
  const app = await assessText("ate something strange from the garden", {
    intake: { recommended_specialty: "GeneralMedicine", urgency: "emergency", concepts: ["toxic_plant"], red_flags: ["toxic_plant"], understood_symptoms: ["ate unknown plant"], reason: "Possible toxic plant" },
  });
  assert.equal(app.level(), "emergency");
});

test("a routine verdict from the AI parser cannot override a detected emergency", async () => {
  const app = await assessText("chest pain", { intake: { recommended_specialty: "GeneralMedicine", urgency: "routine", concepts: [], red_flags: [], understood_symptoms: [] } });
  assert.equal(app.level(), "emergency");
});

test("an old AI emergency verdict does not carry over to new symptoms", async () => {
  const intake = { recommended_specialty: "GeneralMedicine", urgency: "emergency", concepts: [], red_flags: [], understood_symptoms: [] };
  const app = openApp({ intake });
  await app.describe("ate something strange from the garden");
  intake.urgency = "routine";
  await app.describe("mild tooth pain");
  assert.equal(app.screen(), "question");
  app.warningSigns("no");
  await app.submit();
  assert.notEqual(app.level(), "emergency");
});

test("the breathing question asks about trouble breathing, and yes means emergency", async () => {
  const app = openApp();
  await app.describe("mild headache");
  const questions = app.element("dynamicQuestions").innerHTML;
  assert.doesNotMatch(questions, /breathe normally/);
  assert.match(questions, /Trouble breathing right now/);
  app.warningSigns("no");
  app.answer("breathingTrouble");
  await app.submit();
  assert.equal(app.level(), "emergency");
});

test("unrecognised text is not called routine and lists warning signs", async () => {
  for (const text of ["zxqv blorp", "నాకు బాగాలేదు"]) {
    const app = await assessText(text);
    assert.equal(app.level(), "soon", text);
    assert.match(app.advice(), /could not understand/i);
    assert.match(app.advice(), /href="tel:112"/);
  }
});

test("unclear symptoms offer emergency warning-sign questions", async () => {
  const app = openApp();
  await app.describe("zxqv blorp");
  app.warningSigns("yes");
  await app.submit();
  assert.equal(app.level(), "emergency");
});

const furtherEmergencies = [
  "my dad is clutching his chest and sweating",
  "elephant sitting on my chest",
  "I am short of breath and cannot finish a sentence",
  "my wife fainted and hit her head",
  "he is shaking violently and foaming at mouth",
  "I have been thinking of ending everything",
  "life is not worth living",
  "cut my wrist and blood is pouring",
  "cobra bit me in the field",
  "lost vision in one eye suddenly",
  "my arm has gone limp and I am talking funny",
  "newborn is very cold and not feeding",
  "burnt my face with hot oil",
  "hit by a car",
  "saas phool rahi hai",
  "khoon nahi ruk raha",
  "my heart is hurting badly and left hand is numb",
  "I feel like I am suffocating",
  "grandfather fell down and is not talking",
  "baby had a fit",
  "pooping blood",
  "no point in living",
  "he hanged himself",
  "her smile is uneven and she is confused",
  "wasp sting and my throat is swelling",
  "fell from second floor",
  "bahut khoon beh raha hai",
  "pregnant and severe headache with blurred vision",
  "gas leak and everyone is dizzy",
];

for (const phrase of furtherEmergencies) {
  test(`emergency (varied wording): "${phrase}"`, async () => {
    assert.equal((await assessText(phrase)).level(), "emergency");
  });
}

test("every care area asks the same warning-sign question first", async () => {
  for (const text of ["mild tooth pain", "itchy rash on arm", "ear pain blocked ear", "kadupu noppi loose motions", "knee joint pain", "mild headache"]) {
    const app = openApp();
    await app.describe(text);
    assert.match(app.element("dynamicQuestions").innerHTML, /^\s*<fieldset[^>]*warning-check/, text);
    app.warningSigns("yes");
    await app.submit();
    assert.equal(app.level(), "emergency", text);
  }
});

test("no recommendation is given until the warning-sign question is answered", async () => {
  const app = openApp();
  await app.describe("my uncle has terrible pressure behind his breastbone");
  await app.submit();
  assert.equal(app.screen(), "question");
  assert.match(app.element("warningError").textContent, /yes or no/i);
  app.warningSigns("yes");
  await app.submit();
  assert.equal(app.screen(), "results");
  assert.equal(app.level(), "emergency");
  assert.match(app.advice(), /href="tel:14416"/);
});

test("changing the care area keeps a yes to warning signs", async () => {
  const app = openApp();
  await app.describe("mild tooth pain");
  app.warningSigns("yes");
  app.changeArea("skin");
  await app.submit();
  assert.equal(app.level(), "emergency");
});

test("changing yes to no removes the warning sign", async () => {
  const app = openApp();
  await app.describe("mild tooth pain");
  app.warningSigns("yes");
  app.warningSigns("no");
  await app.submit();
  assert.notEqual(app.level(), "emergency");
});

test("new symptoms need a new warning-sign answer", async () => {
  const app = openApp();
  await app.describe("mild tooth pain");
  app.warningSigns("no");
  await app.describe("itchy rash on arm");
  await app.submit();
  assert.equal(app.screen(), "question");
});

test("visitors are told when only basic word matching was used", async () => {
  const down = openApp();
  await down.describe("mild tooth pain");
  assert.match(down.element("parsedSymptoms").textContent, /basic word matching/i);

  const unconfigured = openApp({ intake: { source: "rules-only", recommended_specialty: "GeneralMedicine", urgency: "soon", concepts: [], red_flags: [], understood_symptoms: [], reason: "Gemini_Api is not configured" } });
  await unconfigured.describe("mild tooth pain");
  assert.match(unconfigured.element("parsedSymptoms").textContent, /basic word matching/i);
  assert.doesNotMatch(unconfigured.element("detectedReason").textContent, /Gemini_Api/);

  const working = openApp({ intake: { source: "gemini", recommended_specialty: "Dentistry", urgency: "routine", concepts: ["toothache"], red_flags: [], understood_symptoms: ["tooth pain"], reason: "Tooth pain" } });
  await working.describe("mild tooth pain");
  assert.doesNotMatch(working.element("parsedSymptoms").textContent, /basic word matching/i);
});

test("the page stops waiting if the symptom reader hangs", async () => {
  const app = openApp();
  await app.describe("mild tooth pain");
  assert.ok(app.fetchOptions[0].signal instanceof AbortSignal);
});

test("Ctrl+Enter or Cmd+Enter in the symptom box continues, plain Enter does not", () => {
  const app = openApp();
  let clicks = 0;
  app.element("analyzeBtn").click = () => { clicks += 1; };
  app.key({ key: "Enter" });
  assert.equal(clicks, 0);
  app.key({ key: "Enter", ctrlKey: true });
  app.key({ key: "Enter", metaKey: true });
  assert.equal(clicks, 2);
});

test("visitors can go back from the result to edit their symptoms", async () => {
  const app = await assessText("I cannot breathe");
  assert.equal(app.screen(), "results");
  app.editSymptoms();
  assert.equal(app.screen(), "symptoms");
  assert.equal(app.element("symptomInput").value, "I cannot breathe");
});

test("care options say how soon in plain words", async () => {
  const app = await assessText("mild tooth pain");
  assert.match(app.element("providerList").innerHTML, /Within 1 to 3 days/);
  assert.doesNotMatch(app.element("providerList").innerHTML, /soon care/);
});

test("the visitor's own words are shown back as plain text on both later pages", async () => {
  const typed = '<img src=x onerror=alert(1)> mild tooth pain & "fever"';
  const app = await assessText(typed);
  for (const id of ["symptomWords", "resultWords"]) {
    assert.equal(app.element(id).textContent, typed);
    assert.equal(app.element(id).innerHTML, "", "typed text must never be used as page code");
  }
});

test("the result names the doctor and how soon in one sentence", async () => {
  assert.match((await assessText("mild tooth pain")).advice(), /See a dentist within 1 to 3 days\./);
});

test("the warning-sign question lists every sign", async () => {
  const app = openApp();
  await app.describe("mild tooth pain");
  const questions = app.element("dynamicQuestions").innerHTML;
  for (const sign of ["Chest pain or pressure", "Trouble breathing", "Fainting", "Confusion", "Weakness on one side", "Heavy bleeding", "Poisoning", "Thoughts of self-harm"]) {
    assert.match(questions, new RegExp(`<li>${sign}</li>`));
  }
});

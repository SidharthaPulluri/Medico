const categories = [
  {
    id: "neuro",
    name: "Brain & nerves",
    hint: "Weakness, paralysis, seizure, dizziness",
    specialty: "Neurology",
    symptoms: [
      { id: "paralysis", label: "Sudden weakness or slight paralysis", weight: 5, redFlag: true },
      { id: "facial-droop", label: "Facial droop or one-sided numbness", weight: 5, redFlag: true },
      { id: "seizure", label: "Seizure or fainting with confusion", weight: 5, redFlag: true },
      { id: "headache", label: "Severe unusual headache", weight: 4, redFlag: true },
      { id: "cramps", label: "Muscle cramps or spasms", weight: 2 },
      { id: "mood", label: "Mood swings or personality changes", weight: 2 },
      { id: "dizziness", label: "Dizziness or balance trouble", weight: 3 },
    ],
    questions: [
      { id: "sudden", label: "Did these symptoms start suddenly?", risk: 4 },
      { id: "speech", label: "Trouble speaking or understanding words", risk: 4 },
      { id: "vision", label: "New vision loss or double vision", risk: 3 },
      { id: "oneSide", label: "Symptoms are stronger on one side of the body", risk: 4 },
      { id: "breathingTrouble", label: "Trouble breathing right now", risk: 5 },
    ],
  },
  {
    id: "heart",
    name: "Heart & chest",
    hint: "Chest pain, palpitations, breathlessness",
    specialty: "Cardiology",
    symptoms: [
      { id: "chest-pain", label: "Chest pain or pressure", weight: 5, redFlag: true },
      { id: "breath", label: "Shortness of breath", weight: 4, redFlag: true },
      { id: "palpitations", label: "Irregular heartbeat or palpitations", weight: 3 },
      { id: "swelling", label: "Leg swelling with fatigue", weight: 3 },
      { id: "jaw-arm", label: "Pain spreading to jaw or arm", weight: 5, redFlag: true },
    ],
    questions: [
      { id: "suddenChest", label: "Did chest symptoms start suddenly?", risk: 3 },
      { id: "sweat", label: "Cold sweat, nausea, or clammy skin", risk: 3 },
      { id: "exertion", label: "Worse during walking, stairs, or exertion", risk: 2 },
      { id: "historyHeart", label: "Known heart disease or high blood pressure", risk: 2 },
      { id: "breathingTrouble", label: "Trouble breathing right now", risk: 5 },
    ],
  },
  {
    id: "bone",
    name: "Bones & muscles",
    hint: "Joint pain, injury, back pain",
    specialty: "Orthopedics",
    symptoms: [
      { id: "fracture", label: "Possible fracture or major injury", weight: 4, redFlag: true },
      { id: "back-pain", label: "Back pain", weight: 2 },
      { id: "joint", label: "Joint pain or swelling", weight: 2 },
      { id: "walking", label: "Unable to walk normally", weight: 3 },
      { id: "numb-leg", label: "Numbness with back pain", weight: 4, redFlag: true },
    ],
    questions: [
      { id: "trauma", label: "Pain started after fall, crash, or heavy impact", risk: 3 },
      { id: "feverBone", label: "Fever with joint or back pain", risk: 3 },
      { id: "bladder", label: "Loss of bladder or bowel control", risk: 5 },
      { id: "cannotWalk", label: "Cannot stand or walk safely", risk: 3 },
    ],
  },
  {
    id: "mental",
    name: "Mood & behavior",
    hint: "Anxiety, mood swings, sleep changes",
    specialty: "Psychiatry",
    symptoms: [
      { id: "mood-swings", label: "Mood swings", weight: 2 },
      { id: "panic", label: "Panic attacks", weight: 3 },
      { id: "sleep", label: "Major sleep change", weight: 2 },
      { id: "confusion", label: "Confusion or disorientation", weight: 4, redFlag: true },
      { id: "self-harm", label: "Thoughts of self-harm", weight: 5, redFlag: true },
    ],
    questions: [
      { id: "unsafe", label: "You may hurt yourself or someone else", risk: 5 },
      { id: "hallucination", label: "Hearing or seeing things others do not", risk: 4 },
      { id: "noSleep", label: "Very little sleep for 2 or more nights", risk: 2 },
      { id: "alone", label: "Are you alone without someone who can help right now?", risk: 2 },
    ],
  },
  {
    id: "stomach",
    name: "Stomach & digestion",
    hint: "Abdominal pain, vomiting, bowel changes",
    specialty: "Gastroenterology",
    symptoms: [
      { id: "abdomen", label: "Abdominal pain", weight: 2 },
      { id: "vomit", label: "Repeated vomiting", weight: 3 },
      { id: "blood", label: "Blood in vomit or stool", weight: 5, redFlag: true },
      { id: "dehydration", label: "Signs of dehydration", weight: 4, redFlag: true },
      { id: "diarrhea", label: "Diarrhea lasting more than a day", weight: 2 },
    ],
    questions: [
      { id: "rigid", label: "Hard belly or severe pain when touched", risk: 4 },
      { id: "pregnant", label: "Pregnant or could be pregnant", risk: 3 },
      { id: "feverGI", label: "High fever with stomach symptoms", risk: 3 },
      { id: "breathingTrouble", label: "Trouble breathing right now", risk: 5 },
    ],
  },
  {
    id: "dental",
    name: "Teeth & gums",
    hint: "Toothache, gum swelling, jaw pain",
    specialty: "Dentistry",
    displaySpecialty: "Dentist",
    symptoms: [
      { id: "toothache", label: "Tooth pain or toothache", weight: 4 },
      { id: "gum-swelling", label: "Gum, cheek, or jaw swelling", weight: 4, redFlag: true },
      { id: "chewing-pain", label: "Pain while chewing or biting", weight: 3 },
      { id: "mouth-odor", label: "Bad taste, pus, or foul mouth odor", weight: 3 },
      { id: "dental-trauma", label: "Broken tooth or dental injury", weight: 4, redFlag: true },
    ],
    questions: [
      { id: "faceSwelling", label: "Face, cheek, jaw, or neck is swelling", risk: 4 },
      { id: "dentalFever", label: "Fever with tooth or gum pain", risk: 3 },
      { id: "swallowBreathing", label: "Trouble swallowing or breathing", risk: 5 },
      { id: "cannotOpenMouth", label: "Cannot open mouth normally", risk: 3 },
    ],
  },
  {
    id: "ent",
    name: "Ear, nose & throat",
    hint: "Ear pain, sore throat, sinus, nosebleed",
    specialty: "ENT",
    symptoms: [
      { id: "ear-pain", label: "Ear pain, blocked ear, or discharge", weight: 3 },
      { id: "sore-throat", label: "Sore throat or painful swallowing", weight: 3 },
      { id: "sinus", label: "Sinus pressure, blocked nose, or runny nose", weight: 2 },
      { id: "nosebleed", label: "Repeated or heavy nosebleed", weight: 4, redFlag: true },
      { id: "hearing-loss", label: "Sudden hearing loss or severe dizziness", weight: 5, redFlag: true },
    ],
    questions: [
      { id: "entBreathing", label: "Trouble breathing, choking, or throat swelling", risk: 5 },
      { id: "entFever", label: "High fever with throat, ear, or sinus symptoms", risk: 3 },
      { id: "entBleeding", label: "Nosebleed is heavy or will not stop", risk: 4 },
      { id: "entSuddenHearing", label: "Sudden hearing loss or severe spinning dizziness", risk: 4 },
    ],
  },
  {
    id: "eye",
    name: "Eyes & vision",
    hint: "Eye pain, redness, vision changes",
    specialty: "Ophthalmology",
    symptoms: [
      { id: "eye-pain", label: "Eye pain or severe irritation", weight: 3 },
      { id: "red-eye", label: "Red eye, discharge, or sticky eyelids", weight: 2 },
      { id: "vision-loss", label: "New vision loss, blurred vision, or double vision", weight: 5, redFlag: true },
      { id: "eye-injury", label: "Eye injury or chemical exposure", weight: 5, redFlag: true },
      { id: "light-sensitivity", label: "Light sensitivity with eye pain", weight: 4 },
    ],
    questions: [
      { id: "suddenVisionLoss", label: "Vision changed suddenly", risk: 5 },
      { id: "eyeTrauma", label: "Chemical, dust, sharp object, or injury to the eye", risk: 5 },
      { id: "severeEyePain", label: "Severe eye pain, headache, or vomiting", risk: 4 },
    ],
  },
  {
    id: "skin",
    name: "Skin, hair & nails",
    hint: "Rash, itching, acne, skin infection",
    specialty: "Dermatology",
    symptoms: [
      { id: "rash", label: "Rash, itching, or skin allergy", weight: 3 },
      { id: "skin-infection", label: "Painful swelling, pus, boil, or wound infection", weight: 4 },
      { id: "acne", label: "Acne, pimples, or blackheads", weight: 2 },
      { id: "hair-nail", label: "Hair loss, nail changes, or scalp symptoms", weight: 2 },
      { id: "burn", label: "Burn, blistering, or rapidly spreading skin redness", weight: 5, redFlag: true },
    ],
    questions: [
      { id: "skinFever", label: "Fever with skin redness, swelling, wound, or pus", risk: 4 },
      { id: "rapidRash", label: "Rash is spreading quickly or involves eyes/mouth", risk: 4 },
      { id: "burnLarge", label: "Burn is large, deep, chemical, or on face/genitals", risk: 5 },
    ],
  },
  {
    id: "lung",
    name: "Lungs & breathing",
    hint: "Cough, wheezing, asthma, breathlessness",
    specialty: "Pulmonology",
    symptoms: [
      { id: "cough", label: "Cough, phlegm, or chest congestion", weight: 2 },
      { id: "wheezing", label: "Wheezing or asthma-like breathing", weight: 3 },
      { id: "breathlessness", label: "Shortness of breath", weight: 5, redFlag: true },
      { id: "cough-blood", label: "Coughing blood", weight: 5, redFlag: true },
      { id: "high-fever-cough", label: "High fever with cough or breathing symptoms", weight: 4 },
    ],
    questions: [
      { id: "breathingSevere", label: "Breathing is difficult at rest or lips look blue", risk: 5 },
      { id: "bloodCough", label: "Blood is coming with cough", risk: 5 },
      { id: "oxygenHistory", label: "Known asthma/COPD or low oxygen history", risk: 3 },
    ],
  },
  {
    id: "urinary",
    name: "Urinary & kidney",
    hint: "Burning urine, blood in urine, kidney stone pain",
    specialty: "Urology",
    symptoms: [
      { id: "burning-urine", label: "Burning or painful urination", weight: 3 },
      { id: "blood-urine", label: "Blood in urine", weight: 5, redFlag: true },
      { id: "flank-pain", label: "Side/flank pain or suspected kidney stone", weight: 4 },
      { id: "urine-retention", label: "Cannot pass urine", weight: 5, redFlag: true },
      { id: "urine-frequency", label: "Frequent urination or bladder discomfort", weight: 2 },
    ],
    questions: [
      { id: "cannotUrinate", label: "Unable to pass urine despite urge", risk: 5 },
      { id: "urineFever", label: "Fever with urine symptoms or side pain", risk: 4 },
      { id: "visibleBloodUrine", label: "Visible blood in urine", risk: 4 },
    ],
  },
  {
    id: "women",
    name: "Women’s health",
    hint: "Pregnancy, periods, pelvic pain, vaginal symptoms",
    specialty: "Obstetrics and Gynaecology",
    displaySpecialty: "Gynecologist / Obstetrician",
    symptoms: [
      { id: "pregnancy", label: "Pregnancy-related concern", weight: 4 },
      { id: "pelvic-pain", label: "Pelvic or lower abdominal pain", weight: 3 },
      { id: "period-problem", label: "Irregular, missed, heavy, or painful periods", weight: 3 },
      { id: "vaginal-discharge", label: "Vaginal discharge, itching, or odor", weight: 3 },
      { id: "pregnancy-bleeding", label: "Bleeding during pregnancy", weight: 5, redFlag: true },
    ],
    questions: [
      { id: "pregnantBleeding", label: "Pregnant or possibly pregnant with bleeding/pain", risk: 5 },
      { id: "severePelvicPain", label: "Severe pelvic pain, fainting, or shoulder-tip pain", risk: 5 },
      { id: "heavyBleeding", label: "Bleeding is very heavy or causing dizziness", risk: 4 },
    ],
  },
  {
    id: "child",
    name: "Child health",
    hint: "Infant/child fever, feeding, breathing, dehydration",
    specialty: "Pediatrics",
    displaySpecialty: "Pediatrician",
    symptoms: [
      { id: "child-fever", label: "Fever in baby or child", weight: 3 },
      { id: "child-breathing", label: "Child breathing fast or struggling", weight: 5, redFlag: true },
      { id: "child-dehydration", label: "Poor feeding, very sleepy, or dehydration", weight: 5, redFlag: true },
      { id: "child-rash", label: "Child rash with fever", weight: 4 },
      { id: "child-vomit-diarrhea", label: "Vomiting or diarrhea in child", weight: 3 },
    ],
    questions: [
      { id: "babyYoung", label: "Baby is under 3 months with fever", risk: 5 },
      { id: "childBreathingHard", label: "Child has chest indrawing, blue lips, or severe breathing trouble", risk: 5 },
      { id: "childNotDrinking", label: "Child is not drinking, very drowsy, or passing very little urine", risk: 4 },
    ],
  },
  {
    id: "general",
    name: "General health review",
    hint: "Unclear, mixed, or outside-scope symptoms",
    specialty: "GeneralMedicine",
    displaySpecialty: "General Physician",
    symptoms: [{ id: "general-review", label: "Unclear or mixed symptoms", weight: 1 }],
    questions: [
      { id: "worse", label: "Symptoms are getting worse or spreading", risk: 2 },
      { id: "feverGeneral", label: "Fever, weakness, or body aches are present", risk: 2 },
      { id: "unsafe", label: "You may hurt yourself or someone else", risk: 5 },
      { id: "breathingTrouble", label: "Trouble breathing right now", risk: 5 },
    ],
  },
];

// A required yes/no question in every care area, so safety does not depend on recognising wording.
const warningSignQuestion = {
  id: "severeWarning",
  label: "A warning sign is present now",
  signs: ["Chest pain or pressure", "Trouble breathing", "Fainting", "Confusion", "Weakness on one side", "Heavy bleeding", "Poisoning", "Thoughts of self-harm"],
  risk: 5,
};
categories.forEach((category) => category.questions.unshift(warningSignQuestion));

const providers = [
  {
    name: "Hyderabad Family Health Clinic",
    city: "Hyderabad, Telangana",
    level: "routine",
    specialties: ["Primary Care", "Neurology", "Psychiatry", "Gastroenterology"],
    doctor: "Dr. Kavya Reddy",
    doctorQuality: 4.4,
    hospitalQuality: 4.1,
    costLow: 500,
    costHigh: 1200,
    wait: "Same day to 2 days",
    note: "Affordable first consultation for mild symptoms, basic tests, and referrals.",
  },
  {
    name: "Hyderabad Neuro Care Center",
    city: "Hyderabad, Telangana",
    level: "soon",
    specialties: ["Neurology"],
    doctor: "Dr. Arjun Varma",
    doctorQuality: 4.7,
    hospitalQuality: 4.3,
    costLow: 900,
    costHigh: 2500,
    wait: "24-72 hours",
    note: "Focused neurology visit for cramps, weakness, migraine, numbness, and balance concerns.",
  },
  {
    name: "Hyderabad Multi-Speciality Emergency Hospital",
    city: "Hyderabad, Telangana",
    level: "emergency",
    specialties: ["Emergency Medicine", "Neurology", "Cardiology"],
    doctor: "Emergency and neuro duty team",
    doctorQuality: 4.6,
    hospitalQuality: 4.6,
    costLow: 8000,
    costHigh: 65000,
    wait: "Emergency triage now",
    note: "Best fit for sudden paralysis, facial droop, severe headache, seizure, or stroke-like symptoms.",
  },
  {
    name: "Bengaluru Primary Care Plus",
    city: "Bengaluru, Karnataka",
    level: "routine",
    specialties: ["Primary Care", "Orthopedics", "Gastroenterology"],
    doctor: "Dr. Nisha Rao",
    doctorQuality: 4.4,
    hospitalQuality: 4.2,
    costLow: 600,
    costHigh: 1500,
    wait: "Same day to 3 days",
    note: "Cost-conscious option for mild symptoms and referrals.",
  },
  {
    name: "Bengaluru Heart & Neuro Institute",
    city: "Bengaluru, Karnataka",
    level: "soon",
    specialties: ["Cardiology", "Neurology"],
    doctor: "Dr. Sameer Iyer",
    doctorQuality: 4.7,
    hospitalQuality: 4.5,
    costLow: 1200,
    costHigh: 3500,
    wait: "1-3 days",
    note: "Useful when symptoms suggest nerve or heart involvement but are not immediately dangerous.",
  },
  {
    name: "Bengaluru Tertiary Emergency Hospital",
    city: "Bengaluru, Karnataka",
    level: "emergency",
    specialties: ["Emergency Medicine", "Cardiology", "Neurology", "Orthopedics"],
    doctor: "Emergency duty team",
    doctorQuality: 4.6,
    hospitalQuality: 4.7,
    costLow: 9000,
    costHigh: 80000,
    wait: "Emergency triage now",
    note: "Higher-cost hospital care for red-flag symptoms and severe sudden onset.",
  },
  {
    name: "Mumbai Specialist OPD Network",
    city: "Mumbai, Maharashtra",
    level: "soon",
    specialties: ["Neurology", "Psychiatry", "Gastroenterology"],
    doctor: "Dr. Priya Shah",
    doctorQuality: 4.8,
    hospitalQuality: 4.4,
    costLow: 1500,
    costHigh: 4500,
    wait: "24-72 hours",
    note: "Specialist clinic for moderate neurologic, mood, and digestive concerns.",
  },
  {
    name: "Mumbai Advanced Emergency Hospital",
    city: "Mumbai, Maharashtra",
    level: "emergency",
    specialties: ["Emergency Medicine", "Neurology", "Cardiology", "Psychiatry"],
    doctor: "Emergency duty team",
    doctorQuality: 4.7,
    hospitalQuality: 4.7,
    costLow: 12000,
    costHigh: 95000,
    wait: "Emergency triage now",
    note: "Appropriate for severe or rapidly worsening symptoms.",
  },
  {
    name: "Delhi NCR Mental Health & Family Clinic",
    city: "Delhi NCR",
    level: "routine",
    specialties: ["Primary Care", "Psychiatry"],
    doctor: "Dr. Meera Kapoor",
    doctorQuality: 4.5,
    hospitalQuality: 4.2,
    costLow: 700,
    costHigh: 2200,
    wait: "Same day to 3 days",
    note: "Mild mood, sleep, and general health concerns with referral support.",
  },
  {
    name: "Delhi NCR Emergency & Neuro Center",
    city: "Delhi NCR",
    level: "emergency",
    specialties: ["Emergency Medicine", "Neurology"],
    doctor: "Emergency and neuro duty team",
    doctorQuality: 4.8,
    hospitalQuality: 4.8,
    costLow: 10000,
    costHigh: 90000,
    wait: "Emergency triage now",
    note: "High-acuity option for stroke-like or seizure symptoms in the sample dataset.",
  },
  {
    name: "Chennai Ortho & General Clinic",
    city: "Chennai, Tamil Nadu",
    level: "routine",
    specialties: ["Primary Care", "Orthopedics"],
    doctor: "Dr. S. Krishnan",
    doctorQuality: 4.3,
    hospitalQuality: 4.0,
    costLow: 500,
    costHigh: 1300,
    wait: "Same day to 3 days",
    note: "Practical option for mild injuries, joint pain, back pain, and referral planning.",
  },
  {
    name: "Chennai Emergency Trauma Hospital",
    city: "Chennai, Tamil Nadu",
    level: "emergency",
    specialties: ["Emergency Medicine", "Neurology", "Orthopedics"],
    doctor: "Emergency and trauma duty team",
    doctorQuality: 4.5,
    hospitalQuality: 4.6,
    costLow: 7000,
    costHigh: 70000,
    wait: "Emergency triage now",
    note: "For severe sudden neurologic symptoms, injury, or dangerous red flags.",
  },
  {
    name: "Pune Digestive & Family Clinic",
    city: "Pune, Maharashtra",
    level: "routine",
    specialties: ["Primary Care", "Gastroenterology"],
    doctor: "Dr. Aditi Kulkarni",
    doctorQuality: 4.5,
    hospitalQuality: 4.2,
    costLow: 600,
    costHigh: 1800,
    wait: "Same day to 3 days",
    note: "Good first stop for mild stomach symptoms, dehydration checks, and referrals.",
  },
  {
    name: "Pune Multi-Speciality Urgent Care",
    city: "Pune, Maharashtra",
    level: "soon",
    specialties: ["Gastroenterology", "Cardiology", "Orthopedics", "Neurology"],
    doctor: "Dr. Rahul Deshmukh",
    doctorQuality: 4.5,
    hospitalQuality: 4.3,
    costLow: 1000,
    costHigh: 3200,
    wait: "24-72 hours",
    note: "Moderate symptoms that need faster review than a routine appointment.",
  },
  {
    name: "Kolkata Community Specialist Clinic",
    city: "Kolkata, West Bengal",
    level: "routine",
    specialties: ["Primary Care", "Psychiatry", "Gastroenterology", "Orthopedics"],
    doctor: "Dr. Ananya Sen",
    doctorQuality: 4.4,
    hospitalQuality: 4.1,
    costLow: 450,
    costHigh: 1400,
    wait: "Same day to 3 days",
    note: "Lower-cost consultation route for mild symptoms and referral decisions.",
  },
  {
    name: "Kolkata Neuro Cardiac Emergency Unit",
    city: "Kolkata, West Bengal",
    level: "emergency",
    specialties: ["Emergency Medicine", "Neurology", "Cardiology"],
    doctor: "Emergency duty team",
    doctorQuality: 4.5,
    hospitalQuality: 4.5,
    costLow: 7000,
    costHigh: 65000,
    wait: "Emergency triage now",
    note: "Emergency path for stroke-like signs, severe chest symptoms, or rapidly worsening symptoms.",
  },
];

function prettySymptomToken(token) {
  return String(token || "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function humanizeReasonText(text) {
  return String(text || "").replace(/\b[a-z]+(?:_[a-z0-9]+)+\b/gi, (token) => prettySymptomToken(token).toLowerCase());
}

const state = {
  categoryId: "neuro",
  selectedSymptoms: new Set(),
  selectedQuestions: new Set(),
  warningAnswer: "",
  lastAssessment: null,
  medicalIntake: null,
};

const byId = (id) => document.getElementById(id);

const form = byId("assessmentForm");
const symptomInput = byId("symptomInput");
const analysisPanel = byId("analysisPanel");
const detectedArea = byId("detectedArea");
const detectedReason = byId("detectedReason");
const parsedSymptoms = byId("parsedSymptoms");
const categoryReview = byId("categoryReview");
const suggestedSymptomsField = byId("suggestedSymptomsField");
const symptomOptions = byId("symptomOptions");
const dynamicQuestions = byId("dynamicQuestions");
const severity = byId("severity");
const severityValue = byId("severityValue");
const results = byId("results");
const emptyState = byId("emptyState");
const providerList = byId("providerList");
const sortProviders = byId("sortProviders");
const placesStatus = byId("placesStatus");
const mapsApiKey = byId("mapsApiKey");
const distancePreference = byId("distancePreference");
const addressInput = byId("addressInput");
const applyAddressBtn = byId("applyAddressBtn");
const distanceRange = byId("distanceRange");
const distanceLabelOutput = byId("distanceLabel");
const symptomScreen = byId("symptomScreen");
const questionScreen = byId("questionScreen");
const resultsScreen = byId("resultsScreen");
let mapsLoadPromise = null;
let placeClass = null;
let geocoder = null;

const keywordBank = {
  neuro: {
    general: ["paralysis", "weakness", "weakness of one body side", "altered sensorium", "numb", "numbness", "cramp", "cramps", "spasm", "seizure", "fit", "faint", "dizzy", "dizziness", "balance", "headache", "migraine", "speech", "vision", "mood swing", "one side", "facial"],
    symptoms: {
      paralysis: ["paralysis", "weakness of one body side", "weakness", "weak", "cannot move", "can't move", "limb heavy"],
      "facial-droop": ["face droop", "facial droop", "mouth droop", "one side face"],
      seizure: ["seizure", "fits", "fit", "convulsion", "faint with confusion"],
      headache: ["severe headache", "worst headache", "migraine", "head pain"],
      cramps: ["cramp", "cramps", "spasm", "muscle tight"],
      mood: ["mood", "mood swing", "irritability", "personality"],
      dizziness: ["dizzy", "dizziness", "balance", "vertigo"],
    },
  },
  heart: {
    general: ["chest", "heart", "palpitation", "breath", "breathing", "jaw", "arm pain", "sweat", "pressure"],
    symptoms: {
      "chest-pain": ["chest pain", "chest pressure", "heavy chest", "tight chest"],
      breath: ["shortness of breath", "breathless", "breathing problem", "can't breathe"],
      palpitations: ["palpitation", "heart racing", "irregular heartbeat"],
      swelling: ["leg swelling", "swollen legs", "ankle swelling"],
      "jaw-arm": ["jaw pain", "left arm", "arm pain", "shoulder pain with chest"],
    },
  },
  bone: {
    general: ["bone", "joint", "back", "backpain", "back ache", "lowerback", "fracture", "fall", "injury", "walk", "walking", "stand", "standing", "sit", "sitting", "bend", "bending", "trauma", "sprain"],
    symptoms: {
      fracture: ["fracture", "broken", "major injury", "fall", "accident"],
      "back-pain": ["back pain", "backpain", "back ache", "lower back", "lowerback", "spine", "cannot bend", "can't bend", "cant bend"],
      joint: ["joint", "knee", "shoulder", "ankle", "swelling joint"],
      walking: ["can't walk", "cannot walk", "cant walk", "cannot stand", "can't stand", "cant stand", "cannot sit", "can't sit", "cant sit", "limping", "unable to walk"],
      "numb-leg": ["leg numb", "numbness with back", "sciatica"],
    },
  },
  mental: {
    general: ["mood", "anxiety", "panic", "sleep", "confusion", "self harm", "depression", "hallucination", "behavior"],
    symptoms: {
      "mood-swings": ["mood swing", "mood", "anger", "irritable"],
      panic: ["panic", "anxiety attack", "fear", "heart racing from anxiety"],
      sleep: ["sleep", "insomnia", "not sleeping", "too much sleep"],
      confusion: ["confusion", "confused", "disoriented", "not making sense"],
      "self-harm": ["self harm", "suicide", "kill myself", "hurt myself"],
    },
  },
  stomach: {
    general: [
      "stomach",
      "abdomen",
      "vomit",
      "vomiting",
      "diarrhea",
      "loose motion",
      "loose motions",
      "loosemotion",
      "loosemotions",
      "virechanam",
      "virechanalu",
      "virechanaalu",
      "virechana",
      "bloated",
      "bloating",
      "gas",
      "blood stool",
      "blood in stool",
      "black stool",
      "dehydration",
      "belly",
      "kadupu",
      "kadupu noppi",
      "hot breath",
    ],
    symptoms: {
      abdomen: ["stomach pain", "abdominal pain", "belly pain", "abdomen", "stomach cramp", "stomach cramps", "bloated stomach", "bloating", "gas", "kadupu", "kadupu noppi"],
      vomit: ["vomit", "vomiting", "throwing up", "vaantulu", "vantulu", "vanti", "vomiting sensation"],
      blood: ["blood in stool", "blood vomit", "black stool", "bloody"],
      dehydration: ["dehydration", "very thirsty", "dry mouth", "not urinating", "hot breath"],
      diarrhea: ["diarrhea", "diarrhoea", "loose motion", "loose motions", "loosemotion", "loosemotions", "loose stools", "virechanam", "virechanalu", "virechanaalu", "virechana"],
    },
  },
  dental: {
    general: ["tooth", "teeth", "toothache", "tooth ache", "tooth ace", "tooth pain", "dental", "dentist", "gum", "gums", "jaw pain", "mouth pain", "cavity", "abscess", "wisdom tooth", "chewing pain"],
    symptoms: {
      toothache: ["toothache", "tooth ache", "tooth ace", "tooth pain", "teeth pain", "dental pain", "cavity pain"],
      "gum-swelling": ["gum swelling", "swollen gum", "swollen gums", "cheek swelling", "jaw swelling", "face swelling", "dental abscess", "tooth abscess", "abscess"],
      "chewing-pain": ["chewing pain", "pain while chewing", "pain biting", "biting pain", "hot cold tooth pain", "sensitive tooth"],
      "mouth-odor": ["bad taste", "foul taste", "pus", "mouth odor", "bad smell mouth", "foul mouth"],
      "dental-trauma": ["broken tooth", "tooth broken", "cracked tooth", "dental injury", "tooth injury"],
    },
  },
  ent: {
    general: ["ear", "ear pain", "earache", "ear ache", "blocked ear", "hearing", "throat", "sore throat", "tonsil", "tonsils", "sinus", "nose", "runny nose", "blocked nose", "nose bleed", "nosebleed", "vertigo"],
    symptoms: {
      "ear-pain": ["ear pain", "earache", "ear ache", "blocked ear", "ear discharge", "ear pus"],
      "sore-throat": ["sore throat", "throat pain", "painful swallowing", "tonsil", "tonsils", "voice change", "hoarse voice"],
      sinus: ["sinus", "sinus pressure", "blocked nose", "runny nose", "nasal congestion", "nose blocked"],
      nosebleed: ["nosebleed", "nose bleed", "bleeding nose", "blood from nose"],
      "hearing-loss": ["hearing loss", "cannot hear", "can't hear", "sudden hearing", "severe vertigo", "spinning dizziness"],
    },
  },
  eye: {
    general: ["eye", "eyes", "vision", "red eye", "eye pain", "blurred vision", "double vision", "conjunctivitis", "sticky eye", "light sensitivity"],
    symptoms: {
      "eye-pain": ["eye pain", "pain in eye", "eye irritation", "burning eye"],
      "red-eye": ["red eye", "red eyes", "eye redness", "eye discharge", "sticky eye", "conjunctivitis"],
      "vision-loss": ["vision loss", "blurred vision", "blurry vision", "double vision", "cannot see", "can't see"],
      "eye-injury": ["eye injury", "chemical in eye", "dust in eye", "hit in eye", "foreign body eye"],
      "light-sensitivity": ["light sensitivity", "photophobia", "eye pain light"],
    },
  },
  skin: {
    general: ["skin", "rash", "itching", "itchy", "allergy", "boil", "pus", "wound", "acne", "pimple", "blackhead", "hair loss", "nail", "burn", "blister"],
    symptoms: {
      rash: ["skin rash", "rash", "itching", "itchy", "allergy", "hives"],
      "skin-infection": ["boil", "pus", "wound infection", "skin infection", "painful swelling"],
      acne: ["acne", "pimple", "pimples", "blackheads"],
      "hair-nail": ["hair loss", "scalp", "dandruff", "nail change", "nail infection"],
      burn: ["burn", "blister", "chemical burn", "skin peeling"],
    },
  },
  lung: {
    general: ["cough", "phlegm", "wheezing", "asthma", "breathless", "breathlessness", "shortness of breath", "breathing problem", "chest congestion", "blood cough"],
    symptoms: {
      cough: ["cough", "phlegm", "mucus", "chest congestion"],
      wheezing: ["wheezing", "asthma", "whistling breath"],
      breathlessness: ["shortness of breath", "breathless", "breathlessness", "breathing problem", "can't breathe", "cannot breathe"],
      "cough-blood": ["coughing blood", "blood in cough", "blood cough", "hemoptysis"],
      "high-fever-cough": ["high fever cough", "fever with cough", "fever breathing"],
    },
  },
  urinary: {
    general: ["urine", "urination", "pee", "burning urine", "painful urination", "blood urine", "kidney stone", "flank pain", "bladder"],
    symptoms: {
      "burning-urine": ["burning urination", "burning urine", "painful urination", "pain while peeing", "pee burning"],
      "blood-urine": ["blood in urine", "blood urine", "red urine"],
      "flank-pain": ["flank pain", "side pain", "kidney stone", "stone pain"],
      "urine-retention": ["cannot pass urine", "can't pass urine", "unable to urinate", "urine blocked"],
      "urine-frequency": ["frequent urination", "urine frequency", "bladder discomfort", "continuous feel of urine"],
    },
  },
  women: {
    general: ["pregnant", "pregnancy", "period", "periods", "menstrual", "vaginal", "pelvic", "pcos", "white discharge", "heavy bleeding", "missed period"],
    symptoms: {
      pregnancy: ["pregnant", "pregnancy", "antenatal", "morning sickness"],
      "pelvic-pain": ["pelvic pain", "lower abdominal pain women", "lower belly pain female"],
      "period-problem": ["period pain", "periods", "irregular period", "missed period", "heavy period", "menstrual"],
      "vaginal-discharge": ["vaginal discharge", "white discharge", "vaginal itching", "vaginal odor"],
      "pregnancy-bleeding": ["bleeding during pregnancy", "pregnant bleeding", "pregnancy bleeding"],
    },
  },
  child: {
    general: ["child", "baby", "infant", "newborn", "toddler", "kid", "kids", "pediatric", "paediatric", "poor feeding", "child fever"],
    symptoms: {
      "child-fever": ["child fever", "baby fever", "infant fever", "newborn fever", "kid fever"],
      "child-breathing": ["child breathing", "baby breathing", "baby breathing fast", "breathing fast", "chest indrawing", "blue lips child"],
      "child-dehydration": ["poor feeding", "not feeding", "baby not feeding", "child dehydrated", "very drowsy", "very drowsy child"],
      "child-rash": ["child rash", "baby rash", "rash with fever child"],
      "child-vomit-diarrhea": ["child vomiting", "baby vomiting", "child diarrhea", "baby loose motion"],
    },
  },
  general: {
    general: ["fever", "fatigue", "tired", "weakness", "cold", "body ache", "body aches"],
    symptoms: {
      "general-review": ["fever", "fatigue", "tired", "weakness", "cold", "body ache", "body aches"],
    },
  },
};

const conditionBank = [
  {
    id: "stroke",
    name: "Stroke / TIA red flag",
    categoryId: "neuro",
    specialty: "Neurology",
    severity: "emergency",
    symptoms: ["paralysis", "facial-droop", "dizziness"],
    questions: ["speech", "vision", "oneSide"],
    phrases: ["paralysis", "weakness of one body side", "altered sensorium", "one side", "facial droop", "speech", "vision loss", "stroke"],
  },
  {
    id: "migraine",
    name: "Migraine",
    categoryId: "neuro",
    specialty: "Neurology",
    severity: "soon",
    symptoms: ["headache", "dizziness"],
    questions: ["vision"],
    phrases: ["migraine", "light sensitivity", "nausea", "one sided headache", "headache"],
  },
  {
    id: "muscle_spasm",
    name: "Muscle cramps / spasm",
    categoryId: "neuro",
    specialty: "Neurology",
    severity: "routine",
    symptoms: ["cramps"],
    questions: [],
    phrases: ["cramp", "spasm", "muscle tight"],
  },
  {
    id: "myocardial_infarction",
    name: "Heart attack red flag",
    categoryId: "heart",
    specialty: "Cardiology",
    severity: "emergency",
    symptoms: ["chest-pain", "breath", "jaw-arm"],
    questions: ["sweat", "exertion", "historyHeart"],
    phrases: ["chest pain", "sweating", "left arm", "jaw", "heart attack"],
  },
  {
    id: "arrhythmia",
    name: "Palpitations / arrhythmia",
    categoryId: "heart",
    specialty: "Cardiology",
    severity: "soon",
    symptoms: ["palpitations", "breath"],
    questions: ["historyHeart"],
    phrases: ["palpitation", "heart racing", "irregular heartbeat"],
  },
  {
    id: "fracture",
    name: "Fracture or trauma",
    categoryId: "bone",
    specialty: "Orthopedics",
    severity: "soon",
    symptoms: ["fracture", "walking"],
    questions: ["trauma"],
    phrases: ["fracture", "broken", "fall", "accident"],
  },
  {
    id: "cauda_equina_red_flag",
    name: "Spine emergency red flag",
    categoryId: "bone",
    specialty: "Orthopedics",
    severity: "emergency",
    symptoms: ["back-pain", "numb-leg"],
    questions: ["bladder"],
    phrases: ["back pain", "bladder", "bowel", "leg numb"],
  },
  {
    id: "anxiety_panic",
    name: "Anxiety / panic episode",
    categoryId: "mental",
    specialty: "Psychiatry",
    severity: "routine",
    symptoms: ["panic", "sleep"],
    questions: ["noSleep"],
    phrases: ["panic", "anxiety", "fear", "sleep"],
  },
  {
    id: "suicidal_ideation",
    name: "Self-harm crisis red flag",
    categoryId: "mental",
    specialty: "Psychiatry",
    severity: "emergency",
    symptoms: ["self-harm", "confusion"],
    questions: ["unsafe", "hallucination"],
    phrases: ["self harm", "suicide", "hurt myself", "unsafe"],
  },
  {
    id: "viral_gastroenteritis",
    name: "Viral gastroenteritis / stomach infection",
    categoryId: "stomach",
    specialty: "Gastroenterology",
    severity: "routine",
    symptoms: ["abdomen", "vomit", "diarrhea"],
    questions: ["feverGI"],
    phrases: ["vomiting", "vaantulu", "vantulu", "virechanam", "virechanalu", "virechanaalu", "diarrhea", "diarrhoea", "stomach pain", "kadupu noppi", "loose motion", "loose motions", "loosemotions", "bloated", "bloating", "hot breath"],
  },
  {
    id: "gi_bleeding",
    name: "Gastrointestinal bleeding red flag",
    categoryId: "stomach",
    specialty: "Gastroenterology",
    severity: "emergency",
    symptoms: ["blood", "dehydration"],
    questions: ["rigid"],
    phrases: ["blood", "black stool", "blood vomit", "dehydration"],
  },
  {
    id: "toothache",
    name: "Toothache / dental pain",
    categoryId: "dental",
    specialty: "Dentistry",
    severity: "soon",
    symptoms: ["toothache", "chewing-pain"],
    questions: [],
    phrases: ["toothache", "tooth ache", "tooth ace", "tooth pain", "teeth pain", "cavity pain", "dental pain"],
  },
  {
    id: "dental_abscess_red_flag",
    name: "Dental abscess red flag",
    categoryId: "dental",
    specialty: "Dentistry",
    severity: "emergency",
    symptoms: ["gum-swelling", "mouth-odor"],
    questions: ["faceSwelling", "dentalFever", "swallowBreathing", "cannotOpenMouth"],
    phrases: ["tooth abscess", "dental abscess", "face swelling tooth", "gum swelling fever", "trouble swallowing tooth", "pus tooth"],
  },
  {
    id: "ent_infection",
    name: "ENT infection / irritation",
    categoryId: "ent",
    specialty: "ENT",
    severity: "soon",
    symptoms: ["ear-pain", "sore-throat", "sinus"],
    questions: ["entFever"],
    phrases: ["ear pain", "earache", "sore throat", "throat pain", "sinus", "blocked nose", "tonsil"],
  },
  {
    id: "ent_red_flag",
    name: "ENT red flag",
    categoryId: "ent",
    specialty: "ENT",
    severity: "emergency",
    symptoms: ["nosebleed", "hearing-loss"],
    questions: ["entBreathing", "entBleeding", "entSuddenHearing"],
    phrases: ["trouble breathing throat", "heavy nosebleed", "sudden hearing loss", "severe vertigo"],
  },
  {
    id: "eye_infection_or_irritation",
    name: "Eye infection / irritation",
    categoryId: "eye",
    specialty: "Ophthalmology",
    severity: "soon",
    symptoms: ["eye-pain", "red-eye", "light-sensitivity"],
    questions: [],
    phrases: ["red eye", "eye pain", "eye redness", "eye discharge", "conjunctivitis", "light sensitivity"],
  },
  {
    id: "eye_emergency_red_flag",
    name: "Eye emergency red flag",
    categoryId: "eye",
    specialty: "Ophthalmology",
    severity: "emergency",
    symptoms: ["vision-loss", "eye-injury"],
    questions: ["suddenVisionLoss", "eyeTrauma", "severeEyePain"],
    phrases: ["vision loss", "chemical in eye", "eye injury", "cannot see", "sudden blurred vision"],
  },
  {
    id: "skin_rash_or_infection",
    name: "Skin rash / infection",
    categoryId: "skin",
    specialty: "Dermatology",
    severity: "soon",
    symptoms: ["rash", "skin-infection", "acne", "hair-nail"],
    questions: ["skinFever"],
    phrases: ["skin rash", "itching", "boil", "pus", "acne", "pimples", "hair loss", "nail infection"],
  },
  {
    id: "skin_burn_red_flag",
    name: "Burn / rapidly spreading skin red flag",
    categoryId: "skin",
    specialty: "Dermatology",
    severity: "emergency",
    symptoms: ["burn"],
    questions: ["rapidRash", "burnLarge"],
    phrases: ["large burn", "chemical burn", "rapid rash", "rash in mouth", "skin peeling fever"],
  },
  {
    id: "respiratory_symptoms",
    name: "Cough / wheeze / breathing symptoms",
    categoryId: "lung",
    specialty: "Pulmonology",
    severity: "soon",
    symptoms: ["cough", "wheezing", "high-fever-cough"],
    questions: ["oxygenHistory"],
    phrases: ["cough", "wheezing", "asthma", "phlegm", "fever with cough", "chest congestion"],
  },
  {
    id: "respiratory_red_flag",
    name: "Breathing emergency red flag",
    categoryId: "lung",
    specialty: "Pulmonology",
    severity: "emergency",
    symptoms: ["breathlessness", "cough-blood"],
    questions: ["breathingSevere", "bloodCough"],
    phrases: ["shortness of breath", "cannot breathe", "coughing blood", "blue lips", "breathing difficult at rest"],
  },
  {
    id: "urinary_symptoms",
    name: "Urinary symptoms / possible UTI",
    categoryId: "urinary",
    specialty: "Urology",
    severity: "soon",
    symptoms: ["burning-urine", "flank-pain", "urine-frequency"],
    questions: ["urineFever"],
    phrases: ["burning urination", "painful urination", "kidney stone", "flank pain", "frequent urination"],
  },
  {
    id: "urinary_red_flag",
    name: "Urinary red flag",
    categoryId: "urinary",
    specialty: "Urology",
    severity: "emergency",
    symptoms: ["blood-urine", "urine-retention"],
    questions: ["cannotUrinate", "visibleBloodUrine"],
    phrases: ["cannot pass urine", "blood in urine", "unable to urinate", "urine blocked"],
  },
  {
    id: "gynecology_symptoms",
    name: "Gynecology / pregnancy concern",
    categoryId: "women",
    specialty: "Obstetrics and Gynaecology",
    severity: "soon",
    symptoms: ["pregnancy", "pelvic-pain", "period-problem", "vaginal-discharge"],
    questions: [],
    phrases: ["pregnancy", "period pain", "missed period", "pelvic pain", "vaginal discharge", "white discharge"],
  },
  {
    id: "obgyn_red_flag",
    name: "Pregnancy or pelvic red flag",
    categoryId: "women",
    specialty: "Obstetrics and Gynaecology",
    severity: "emergency",
    symptoms: ["pregnancy-bleeding"],
    questions: ["pregnantBleeding", "severePelvicPain", "heavyBleeding"],
    phrases: ["pregnancy bleeding", "pregnant bleeding", "severe pelvic pain", "heavy bleeding dizzy"],
  },
  {
    id: "pediatric_symptoms",
    name: "Child health concern",
    categoryId: "child",
    specialty: "Pediatrics",
    severity: "soon",
    symptoms: ["child-fever", "child-rash", "child-vomit-diarrhea"],
    questions: [],
    phrases: ["child fever", "baby fever", "child vomiting", "baby loose motion", "child rash"],
  },
  {
    id: "pediatric_red_flag",
    name: "Child emergency red flag",
    categoryId: "child",
    specialty: "Pediatrics",
    severity: "emergency",
    symptoms: ["child-breathing", "child-dehydration"],
    questions: ["babyYoung", "childBreathingHard", "childNotDrinking"],
    phrases: ["baby not feeding", "child breathing fast", "blue lips child", "baby under 3 months fever", "child very drowsy"],
  },
];

function money(low, high, city) {
  return `Rs. ${low.toLocaleString("en-IN")}-Rs. ${high.toLocaleString("en-IN")}`;
}

function activeCategory() {
  return categories.find((category) => category.id === state.categoryId) ?? categories[0];
}

function renderCategories() {
  categoryReview.innerHTML = categories
    .map(
      (category) => `
        <option value="${category.id}" ${category.id === state.categoryId ? "selected" : ""}>${category.name}</option>
      `,
    )
    .join("");
}

function renderGuidedQuestions() {
  const category = activeCategory();
  analysisPanel.classList.remove("hidden");
  suggestedSymptomsField.classList.remove("hidden");
  dynamicQuestions.classList.remove("hidden");
  const specialtyLabel = category.displaySpecialty || category.specialty;
  detectedArea.textContent = category.id === "general" ? "something for a General Physician" : category.name.toLowerCase();
  detectedReason.textContent =
    state.medicalIntake
      ? humanizeReasonText(state.medicalIntake.reason)
      : category.id === "general"
        ? "Your symptoms could fit more than one care area, so a General Physician is a good place to start."
        : `I matched your description to ${specialtyLabel.toLowerCase()} clues.`;
  if (parsedSymptoms) {
    const parsed = (state.medicalIntake?.understood_symptoms || [])
      .slice(0, 4)
      .map(prettySymptomToken)
      .join(", ");
    parsedSymptoms.textContent = state.medicalIntake
      ? parsed && `We understood: ${parsed.toLowerCase()}.`
      : "Our full symptom reader is unavailable, so only basic word matching was used. Please check every answer carefully.";
  }
  renderCategories();

  symptomOptions.innerHTML = category.symptoms
    .map(
      (symptom) => `
        <label class="symptom-item">
          <input type="checkbox" name="symptom" value="${symptom.id}" ${state.selectedSymptoms.has(symptom.id) ? "checked" : ""} />
          <span>${symptom.label}${symptom.redFlag ? "<small>Can be serious</small>" : ""}</span>
        </label>
      `,
    )
    .join("");

  dynamicQuestions.innerHTML = `
    <fieldset class="warning-check bubble" aria-describedby="warningError">
      <legend>Is any of this happening now?</legend>
      <ul class="sign-list">${warningSignQuestion.signs.map((sign) => `<li>${sign}</li>`).join("")}</ul>
      <div class="warning-options">
        <label><input type="radio" name="warningSigns" value="yes" ${state.warningAnswer === "yes" ? "checked" : ""} /> Yes</label>
        <label><input type="radio" name="warningSigns" value="no" ${state.warningAnswer === "no" ? "checked" : ""} /> No, none of these</label>
      </div>
      <p class="warning-error" id="warningError" role="alert"></p>
    </fieldset>
    <fieldset class="bubble">
    <legend>Does any of this apply?</legend>
    <div class="choice-list">
    ${category.questions
      .filter((question) => question !== warningSignQuestion)
      .map(
        (question) => `
          <label class="question-item">
            <input type="checkbox" name="question" value="${question.id}" ${state.selectedQuestions.has(question.id) ? "checked" : ""} />
            <span>${question.label}</span>
          </label>
        `,
      )
      .join("")}
    </div>
    </fieldset>
  `;
}

// Emergency wording in English, Hinglish, and Telugu written in English letters.
// Patterns run on normalizeText() output: lowercase, no punctuation, so "can't" is "can t".
// When unsure, these lean towards emergency advice. Order decides the care area only.
// These rules need clinician review before real-world use.
const CANNOT = "(?:can ?not|can t|cant|unable to|not able to|could not|couldn t|struggling to)";
const emergencyRules = [
  {
    id: "self-harm",
    categoryId: "mental",
    label: "thoughts of suicide or self-harm",
    patterns: [
      /\bsuicid\w*/,
      /\bself ?harm\w*/,
      /\bkill(?:ing)? (?:myself|himself|herself|themselves)\b/,
      /\b(?:hurt|harm|hurting|harming|cutting) myself\b/,
      /\b(?:end|ending|take|taking) (?:my|his|her) (?:own )?life\b/,
      /\bend it all\b/,
      /\b(?:want|wants|wish|wanna|rather|better)(?: \w+){0,3} (?:die|dead)\b/,
      /\b(?:don t|dont|do not|doesn t|does not|not) want to (?:live|be alive|exist|wake up)\b/,
      /\bno reason to live\b|\bnot worth living\b|\bno point (?:in )?living\b/,
      /\bhang(?:ed|ing)? (?:myself|himself|herself)\b/,
      /\bending (?:everything|it)\b/,
      /\b(?:cut|slit|slashed)(?: \w+){0,2} wrists?\b/,
      /\b(?:aa?tma ?hatya|khud ?kh?ushi)\b/,
      /\b(?:marna|mar ja\w*|marne)(?: \w+){0,2} (?:chaht\w*|hai|mann|man)\b/,
      /\b(?:jeena|jina|jeene)(?: \w+){0,3} (?:nahi|nahin|nhi)\b/,
      /\b(?:chani|chacc?hi|sacc?hi) ?po\w*/,
      /\bb(?:r)?ath?akalan\w*/,
    ],
  },
  {
    id: "pregnancy",
    categoryId: "women",
    label: "a warning sign in pregnancy",
    patterns: [/\bpregnan\w*\b.*\bbleed\w*/, /\bbleed\w*\b.*\bpregnan\w*/, /\bpregnan\w*\b.*\bbaby\b.*\b(?:not moving|stopped moving)\b/, /\bpregnan\w*\b.*\b(?:severe headache|blurred vision)\b/],
  },
  {
    id: "infant",
    categoryId: "child",
    label: "warning signs in a baby",
    patterns: [/\b(?:baby|infant|newborn)\b.*\b(?:not (?:feeding|drinking|waking)|drowsy|limp|lethargic|very cold|(?:had|having|got) a fit)\b/],
  },
  {
    id: "chest",
    categoryId: "heart",
    label: "chest pain or a possible heart attack",
    patterns: [
      /\bheart(?: is)? (?:hurts|hurting|paining)\b/,
      /\bheart attack\b|\bcardiac arrest\b/,
      /\bchest(?: (?:feels?|feeling|is|has|got|very|so|really|and|a|bit|some)){0,3} (?:pain\w*|pressure|tight\w*|heavy|heaviness|crushing|squeezing|hurts|hurting)\b/,
      /\b(?:pain|pressure|tightness|heaviness|squeezing)(?: (?:in|on|across|of|the|my|his|her|left|right|side|centre|center)){1,4} chest\b/,
      /\b(?:heavy|tight) chest\b/,
      /\b(?:clutching|holding|sitting on|weight on)(?: \w+)? chest\b/,
      /\b(?:seene|sine|seena|chh?aa?th?i|chest)(?: \w+){0,2} (?:dard|dabav|bhaa?ri|jakdan)\b/,
      /\bdil ka daura\b/,
      /\b(?:chh?aa?th?i|gunde|chest)\w*(?: \w+){0,2} (?:nopp?i|baruvu\w*|pattes\w*)\b/,
      /\bgunde ?potu\b/,
    ],
  },
  {
    id: "stroke",
    categoryId: "neuro",
    label: "possible stroke signs",
    patterns: [
      /\bstroke\b/,
      /\bparaly(?:sis|sed|zed)\b/,
      /\b(?:face|mouth|facial|smile)(?: (?:is|has|has gone|went|was|one|side|on|of|his|her|my|suddenly|started)){0,4} (?:droop\w*|crooked|twisted|numb|sagging|uneven)\b/,
      /\bfell\b.*\bnot (?:talking|speaking)\b/,
      /\b(?:droop\w*|crooked|twisted) (?:face|mouth|smile)\b/,
      /\b(?:slurred|slurring|garbled)\b/,
      new RegExp(`\\b${CANNOT} (?:speak|talk)\\b`),
      /\b(?:trouble|difficulty) (?:speaking|talking)\b|\b(?:talking|speaking) (?:funny|strange\w*|weird\w*)\b/,
      /\b(?:arm|leg|hand)(?: \w+){0,2} limp\b/,
      /\blost (?:my |his |her )?(?:vision|sight|eyesight)\b/,
      /\b(?:left|right|one) side(?: \w+){0,4} (?:weak\w*|numb\w*)\b/,
      /\b(?:weak\w*|numb\w*)(?: \w+){0,3} (?:left|right|one) side\b/,
      /\bsudden(?:ly)?(?: \w+){0,3} (?:weakness|numbness|blind\w*|vision loss|loss of vision)\b/,
      /\b(?:worst|thunderclap)(?: \w+)? headache\b|\bsudden(?:ly)? severe headache\b/,
      /\b(?:lakwa|laqwa|lakva|falij)\b/,
      /\b(?:muh|munh|chehra)(?: \w+){0,2} tedh\w*/,
      /\bpaksha ?vath?am\b/,
      /\b(?:mukham|mooth?i|muthi)(?: \w+){0,2} vankar\w*/,
    ],
  },
  {
    id: "breathing",
    categoryId: "lung",
    label: "trouble breathing",
    patterns: [
      new RegExp(`\\b${CANNOT} breath(?:e|ing)?\\b(?!(?: \\w+){0,3} nose)`),
      /\b(?:trouble|difficulty|struggling|hard time|problem)(?: (?:in|with|while))? breathing\b(?!(?: \w+){0,3} nose)/,
      /\bbreathing (?:difficulty|trouble)\b/,
      /\b(?:hard|difficult) to breathe?\b(?!(?: \w+){0,3} nose)/,
      /\b(?:not|stopped) breathing\b/,
      /\bgasping\b|\bchoking\b|\bsuffocat\w*/,
      /\b(?:short|out) of breath\b/,
      /\bblue lips\b|\b(?:lips|face)(?: \w+){0,2} blue\b/,
      /\banaphyla\w*/,
      /\btongue(?: \w+)? (?:swelling|swollen)\b|\b(?:swelling|swollen)(?: \w+){0,2} tongue\b/,
      /\bthroat(?: \w+)? clos(?:ing|ed)\b/,
      /\b(?:sting|stung|allerg\w*)\b.*\b(?:throat|face|lips?)(?: \w+)? (?:swelling|swollen)\b/,
      /\bsaa?n?s(?: \w+){0,3} (?:nahi|nahin|nhi|dikkat|taklee?f|problem|phool\w*|ruk\w*|atak\w*)\b/,
      /\bd[au]m ghut\w*/,
      /\b(?:oo?piri|swasa|shwasa)(?: \w+)? (?:aa?da\w*|raa?va\w*|teesuko\w*|andat\w*|ibbandi|kashtam)\b/,
    ],
  },
  {
    id: "unconscious",
    categoryId: "neuro",
    label: "loss of consciousness or a seizure",
    patterns: [
      /\bunconscious\b|\bunresponsive\b|\bnot responding\b|\blost consciousness\b/,
      /\bpassed out\b|\bcollapsed\b|\bfainted\b/,
      /\bfoam\w*(?: \w+){0,3} mouth\b|\bshaking (?:violently|uncontrollably)\b/,
      /\b(?:won t|not|cannot be|can t be) (?:wake|waking|woken)\b/,
      /\bseizures?\b|\bconvuls\w*|\b(?:having|had|got|getting) fits\b/,
      /\bbeh?osh\w*|\bmirgi\b/,
      /\bspruha\b|\bmoorcha\b/,
    ],
  },
  {
    id: "vomiting-blood",
    categoryId: "stomach",
    label: "vomiting blood, or black or bloody stool",
    patterns: [
      /\b(?:vomit\w*|throwing up|puking|pooping|passing)(?: \w+){0,2} blood\b/,
      /\bblood(?: (?:in|with|my|the|his|her)){0,2} (?:vomit\w*|stools?|motions?)\b/,
      /\b(?:black|tarry|bloody)(?: (?:and|black|tarry|sticky))* (?:stools?|motions?|vomit)\b/,
      /\bkhoon(?: \w+){0,2} ulti\w*|\bulti\w*(?: \w+){0,2} khoon\b/,
      /\brakth?am(?: \w+){0,2} (?:vaa?nth?i|vaa?nth?ulu)\b|\b(?:vaa?nth?i|vaa?nth?ulu)\w*(?: \w+){0,2} rakth?am\b/,
    ],
  },
  { id: "coughing-blood", categoryId: "lung", label: "coughing up blood", patterns: [/\bcough\w*(?: up)? blood\b/] },
  {
    id: "bleeding",
    categoryId: "general",
    label: "heavy bleeding",
    patterns: [
      /\b(?:profuse|uncontroll\w*|severe|non ?stop) bleeding\b/,
      /\bblood(?: \w+){0,2} (?:pouring|gushing|spurting|not stopping|won t stop)\b/,
      /\bkhoon(?: \w+){0,2} (?:beh|bah)\b/,
      /\bkhoon(?: \w+){0,2} (?:nahi|nahin|nhi) ruk\w*/,
      /\bbleeding(?: \w+){0,2} (?:heavily|a lot|profusely|uncontroll\w*|not stopping|won t stop|non ?stop)\b/,
    ],
    // Heavy periods need care soon, but are not a 112 call on wording alone.
    unless: /\b(?:periods?|menstrual)\b/,
  },
  {
    id: "poisoning",
    categoryId: "general",
    label: "possible poisoning or overdose",
    patterns: [
      /(?<!food )\bpoison(?:ed)?\b/,
      /\boverdos\w*/,
      /\bgas leak\b/,
      /\b(?:drank|drunk|drink|swallowed|ate|consumed|ingested)(?: \w+){0,2} (?:pesticide|insecticide|bleach|phenyl|acid|kerosene|harpic|detergent|battery)\b/,
      /\btoo many(?: \w+){0,2} (?:pills?|tablets?|capsules?)\b/,
      /\b(?:took|taken|swallowed) \d{2,}(?: (?!mg\b)\w+){0,2} (?:pills|tablets|capsules)\b/,
      /\bz[ae]h[ae]r\b|\bpurugula? mandu\b/,
    ],
  },
  {
    id: "bite",
    categoryId: "general",
    label: "a snake bite or scorpion sting",
    patterns: [
      /\b(?:cobra|viper|krait) bit\w*/,
      /\bsnake ?bit\w*|\bsnake(?: \w+){0,2} bit\w*|\bbit\w*(?: \w+){0,3} snake\b/,
      /\bscorpion (?:sting|bite|stung)\b/,
      /\bsaa?m?n?p(?: \w+){0,3} (?:kaa?t\w*|das\w*)\b/,
      /\bpaa?mu(?: \w+){0,2} (?:karich\w*|kaa?tu)\b/,
    ],
  },
  {
    id: "injury",
    categoryId: "bone",
    label: "a serious injury",
    patterns: [/\bhead injury\b/, /\bfell from(?: \w+){0,3} (?:floor|roof|terrace|building|balcony|height)\b/, /\belectric shock\b|\belectrocut\w*/, /\bdrown\w*/, /\bstabbed\b|\bgun ?shot\b/, /\b(?:severe|major|serious) burns?\b|\bburn(?:t|ed)(?: \w+){0,2} face\b/, /\bhit by (?:a |an )?(?:car|bus|truck|lorry|bike|auto|train)\b/],
  },
];

// Removes only symptoms the person clearly says they do not have, so "no chest pain" is not read as chest pain.
const DENIABLE = "(?:chest (?:pain|pressure|tightness)|(?:difficulty|trouble|problem) breathing|breathing (?:difficulty|trouble|problem)|shortness of breath|breathlessness|suicidal thoughts|blood in (?:stool|urine|vomit)|bleeding|fever|cough|vomiting|weakness|numbness|paralysis|seizures?|headache)";
const denialPattern = new RegExp(`\\b(?:no|without|denies|don t have|dont have|do not have|not having)(?: any)? ${DENIABLE}(?: (?:or|nor)(?: any)? ${DENIABLE})*\\b`, "g");

function symptomTextForRules(text) {
  return normalizeText(text).replace(denialPattern, " ").replace(/\bsleep paralysis\b/g, "sleep").replace(/\s+/g, " ").trim();
}

function detectEmergency(text) {
  const cleaned = symptomTextForRules(text);
  if (!cleaned) return null;
  return emergencyRules.find((rule) => !rule.unless?.test(cleaned) && rule.patterns.some((pattern) => pattern.test(cleaned))) || null;
}

function currentEmergency() {
  const detected = detectEmergency(symptomInput.value || "");
  if (detected) return detected;
  // Later steps may raise urgency, but must not lower an emergency found by the AI parser.
  if (state.medicalIntake?.urgency === "emergency") return { id: "ai", label: "a possible emergency sign" };
  return null;
}

function inferFromText(text) {
  const normalized = symptomTextForRules(text);
  const mlPrediction = predictMlCategory(normalized);
  const safetyCategory = safetyRoutingCategory(normalized);
  const scores = categories.map((category) => {
    const bank = keywordBank[category.id];
    const generalWeight = category.id === "general" ? 1 : 2;
    const symptomWeight = category.id === "general" ? 1 : 3;
    const generalScore = bank.general.reduce((score, word) => score + (normalized.includes(word) ? generalWeight : 0), 0);
    const symptomScore = Object.values(bank.symptoms)
      .flat()
      .reduce((score, word) => score + (normalized.includes(word) ? symptomWeight : 0), 0);
    const mlScore = mlPrediction?.categoryId === category.id && mlPrediction.confidence >= 0.2 ? 4 + mlPrediction.confidence * 8 : 0;
    return { category, score: generalScore + symptomScore + mlScore, ruleScore: generalScore + symptomScore, mlScore };
  });
  scores.sort((a, b) => b.score - a.score);

  const topRule = scores.reduce((best, score) => (score.ruleScore > best.ruleScore ? score : best), scores[0]);
  const best = safetyCategory || chooseRoutingCategory(scores, mlPrediction, topRule);
  const matchedSymptoms = best.symptoms
    .filter((symptom) => (keywordBank[best.id].symptoms[symptom.id] || []).some((word) => normalized.includes(word)))
    .map((symptom) => symptom.id);

  return {
    categoryId: best.id,
    matchedSymptoms,
    confidence: scores[0].score,
    mlCategoryId: mlPrediction?.categoryId || "",
    mlConfidence: mlPrediction?.confidence || 0,
    recognized: topRule.ruleScore > 0,
  };
}

function chooseRoutingCategory(scores, mlPrediction, topRule) {
  const general = categories.find((category) => category.id === "general");
  const [best, second] = scores;
  const isWeakMlOnly =
    topRule.ruleScore === 0 &&
    mlPrediction &&
    best.category.id === mlPrediction.categoryId &&
    mlPrediction.confidence < 0.55;
  const isWeakMixedSignal =
    topRule.ruleScore > 0 &&
    best.ruleScore <= 2 &&
    best.mlScore > 0 &&
    second &&
    best.score - second.score < 2;

  if (!best || best.score <= 0 || isWeakMlOnly || isWeakMixedSignal) return general;
  return best.category;
}

function safetyRoutingCategory(normalizedText) {
  const category = (id) => categories.find((item) => item.id === id);
  if (!normalizedText) return null;
  const emergency = detectEmergency(normalizedText);
  if (emergency) {
    const forChild = emergency.id !== "pregnancy" && /\b(?:baby|infant|newborn|toddler)\b/.test(normalizedText);
    return category(forChild ? "child" : emergency.categoryId);
  }
  if (normalizedText.includes("self harm") || normalizedText.includes("suicide") || normalizedText.includes("hurt myself")) return category("mental");
  if (
    normalizedText.includes("weakness of one body side") ||
    normalizedText.includes("facial droop") ||
    normalizedText.includes("slurred speech") ||
    normalizedText.includes("altered sensorium") ||
    (normalizedText.includes("one side") && (normalizedText.includes("weak") || normalizedText.includes("numb") || normalizedText.includes("speech")))
  ) {
    return category("neuro");
  }
  if (
    (normalizedText.includes("chest pain") || normalizedText.includes("chest pressure") || normalizedText.includes("chest tight")) &&
    (normalizedText.includes("sweat") || normalizedText.includes("breath") || normalizedText.includes("jaw") || normalizedText.includes("left arm"))
  ) {
    return category("heart");
  }
  if (
    normalizedText.includes("blood in stool") ||
    normalizedText.includes("black stool") ||
    normalizedText.includes("blood vomit") ||
    normalizedText.includes("stomach bleeding")
  ) {
    return category("stomach");
  }
  if ((normalizedText.includes("back pain") || normalizedText.includes("backpain") || normalizedText.includes("lower back") || normalizedText.includes("spine pain")) && (normalizedText.includes("bladder") || normalizedText.includes("bowel") || normalizedText.includes("saddle"))) {
    return category("bone");
  }
  return null;
}

function normalizeText(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function textTokens(text) {
  const stopwords = new Set(["a", "an", "and", "are", "as", "at", "be", "been", "by", "can", "for", "from", "have", "has", "i", "in", "is", "it", "may", "of", "on", "or", "that", "the", "this", "to", "with", "you", "your"]);
  const words = normalizeText(text)
    .split(" ")
    .filter((word) => word.length >= 3 && !stopwords.has(word));
  const tokens = [...words];
  for (let index = 0; index < words.length - 1; index += 1) tokens.push(`${words[index]} ${words[index + 1]}`);
  return tokens;
}

function predictMlCategory(normalizedText) {
  const model = window.CAREMATCH_ML_MODEL;
  if (!model?.classes || !model?.vocab?.length || !normalizedText) return null;

  const vocab = new Set(model.vocab);
  const tokens = textTokens(normalizedText).filter((token) => vocab.has(token));
  if (!tokens.length) return null;

  const vocabSize = model.vocab.length;
  const classScores = model.categories.map((categoryId) => {
    const cls = model.classes[categoryId];
    const prior = Math.log((cls.docs + 1) / (model.totalDocs + model.categories.length));
    const tokenScore = tokens.reduce((sum, token) => {
      const count = cls.tokens[token] || 0;
      return sum + Math.log((count + 1) / (cls.totalTokens + vocabSize));
    }, 0);
    return { categoryId, score: prior + tokenScore };
  });

  classScores.sort((a, b) => b.score - a.score);
  const [best, second] = classScores;
  const confidence = second ? Math.min(1, Math.max(0, (best.score - second.score) / 8)) : 0;
  return { categoryId: best.categoryId, confidence };
}

async function fetchMedicalIntake(text) {
  if (!text || window.location.protocol === "file:") return null;
  const response = await fetch("/api/medical-intake", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symptoms: text }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) return null;
  const intake = await response.json();
  return intake?.source === "rules-only" ? null : intake;
}

function categoryIdFromSpecialty(specialty) {
  const map = {
    Neurology: "neuro",
    Cardiology: "heart",
    Orthopedics: "bone",
    Psychiatry: "mental",
    Gastroenterology: "stomach",
    Dentistry: "dental",
    ENT: "ent",
    Ophthalmology: "eye",
    Dermatology: "skin",
    Pulmonology: "lung",
    Urology: "urinary",
    "Obstetrics and Gynaecology": "women",
    Pediatrics: "child",
    GeneralMedicine: "general",
  };
  return map[specialty] || "";
}

function applyMedicalIntake(intake) {
  if (!intake) return;
  const categoryId = categoryIdFromSpecialty(intake.recommended_specialty);
  if (categoryId && (categoryId !== "general" || state.selectedSymptoms.size === 0)) state.categoryId = categoryId;

  const conceptText = normalizeText([...(intake.concepts || []), ...(intake.understood_symptoms || []), ...(intake.red_flags || [])].join(" "));
  const addSymptom = (id) => state.selectedSymptoms.add(id);
  const addQuestion = (id) => state.selectedQuestions.add(id);

  if (state.categoryId === "bone") {
    if (conceptText.includes("back") || conceptText.includes("spine") || conceptText.includes("bend")) addSymptom("back-pain");
    if (conceptText.includes("walk") || conceptText.includes("stand") || conceptText.includes("sit") || conceptText.includes("limitation")) addSymptom("walking");
    if (conceptText.includes("numb") || conceptText.includes("sciatica")) addSymptom("numb-leg");
    if (conceptText.includes("bladder") || conceptText.includes("bowel") || conceptText.includes("saddle")) addQuestion("bladder");
  }
  if (state.categoryId === "heart") {
    if (conceptText.includes("chest")) addSymptom("chest-pain");
    if (conceptText.includes("breath")) addSymptom("breath");
    if (conceptText.includes("palpitation") || conceptText.includes("racing")) addSymptom("palpitations");
    if (conceptText.includes("arm") || conceptText.includes("jaw")) addSymptom("jaw-arm");
    if (conceptText.includes("sweat") || conceptText.includes("clammy")) addQuestion("sweat");
  }
  if (state.categoryId === "neuro") {
    if (conceptText.includes("weak") || conceptText.includes("paralysis")) addSymptom("paralysis");
    if (conceptText.includes("face")) addSymptom("facial-droop");
    if (conceptText.includes("seizure")) addSymptom("seizure");
    if (conceptText.includes("headache") || conceptText.includes("migraine")) addSymptom("headache");
    if (conceptText.includes("speech")) addQuestion("speech");
    if (conceptText.includes("one side")) addQuestion("oneSide");
  }
  if (state.categoryId === "stomach") {
    if (conceptText.includes("abdomen") || conceptText.includes("stomach") || conceptText.includes("belly")) addSymptom("abdomen");
    if (conceptText.includes("vomit") || conceptText.includes("nausea")) addSymptom("vomit");
    if (conceptText.includes("diarrhea") || conceptText.includes("loose")) addSymptom("diarrhea");
    if (conceptText.includes("blood") || conceptText.includes("black stool")) addSymptom("blood");
    if (conceptText.includes("dehydrat")) addSymptom("dehydration");
  }
  if (state.categoryId === "mental") {
    if (conceptText.includes("panic") || conceptText.includes("anxiety")) addSymptom("panic");
    if (conceptText.includes("sleep")) addSymptom("sleep");
    if (conceptText.includes("confusion") || conceptText.includes("disorient")) addSymptom("confusion");
    if (conceptText.includes("self harm") || conceptText.includes("suicide") || conceptText.includes("unsafe")) addSymptom("self-harm");
  }
  if (state.categoryId === "dental") {
    if (conceptText.includes("tooth") || conceptText.includes("dental") || conceptText.includes("cavity")) addSymptom("toothache");
    if (conceptText.includes("gum") || conceptText.includes("swelling") || conceptText.includes("abscess")) addSymptom("gum-swelling");
    if (conceptText.includes("chew") || conceptText.includes("biting")) addSymptom("chewing-pain");
    if (conceptText.includes("pus") || conceptText.includes("foul")) addSymptom("mouth-odor");
    if (conceptText.includes("swallow") || conceptText.includes("breath")) addQuestion("swallowBreathing");
  }
  if (state.categoryId === "ent") {
    if (conceptText.includes("ear")) addSymptom("ear-pain");
    if (conceptText.includes("throat") || conceptText.includes("tonsil")) addSymptom("sore-throat");
    if (conceptText.includes("sinus") || conceptText.includes("nose")) addSymptom("sinus");
    if (conceptText.includes("nosebleed") || conceptText.includes("blood from nose")) addSymptom("nosebleed");
    if (conceptText.includes("hearing") || conceptText.includes("vertigo")) addSymptom("hearing-loss");
  }
  if (state.categoryId === "eye") {
    if (conceptText.includes("eye pain")) addSymptom("eye-pain");
    if (conceptText.includes("red eye") || conceptText.includes("conjunctivitis") || conceptText.includes("discharge")) addSymptom("red-eye");
    if (conceptText.includes("vision") || conceptText.includes("cannot see")) addSymptom("vision-loss");
    if (conceptText.includes("injury") || conceptText.includes("chemical")) addSymptom("eye-injury");
  }
  if (state.categoryId === "skin") {
    if (conceptText.includes("rash") || conceptText.includes("itch")) addSymptom("rash");
    if (conceptText.includes("boil") || conceptText.includes("pus") || conceptText.includes("infection")) addSymptom("skin-infection");
    if (conceptText.includes("acne") || conceptText.includes("pimple")) addSymptom("acne");
    if (conceptText.includes("burn") || conceptText.includes("blister")) addSymptom("burn");
  }
  if (state.categoryId === "lung") {
    if (conceptText.includes("cough") || conceptText.includes("phlegm")) addSymptom("cough");
    if (conceptText.includes("wheez") || conceptText.includes("asthma")) addSymptom("wheezing");
    if (conceptText.includes("breath")) addSymptom("breathlessness");
    if (conceptText.includes("blood")) addSymptom("cough-blood");
  }
  if (state.categoryId === "urinary") {
    if (conceptText.includes("burning") || conceptText.includes("painful urination")) addSymptom("burning-urine");
    if (conceptText.includes("blood")) addSymptom("blood-urine");
    if (conceptText.includes("stone") || conceptText.includes("flank")) addSymptom("flank-pain");
    if (conceptText.includes("cannot pass urine") || conceptText.includes("retention")) addSymptom("urine-retention");
  }
  if (state.categoryId === "women") {
    if (conceptText.includes("pregnan")) addSymptom("pregnancy");
    if (conceptText.includes("pelvic")) addSymptom("pelvic-pain");
    if (conceptText.includes("period") || conceptText.includes("menstrual")) addSymptom("period-problem");
    if (conceptText.includes("discharge")) addSymptom("vaginal-discharge");
    if (conceptText.includes("bleeding")) addSymptom("pregnancy-bleeding");
  }
  if (state.categoryId === "child") {
    if (conceptText.includes("fever")) addSymptom("child-fever");
    if (conceptText.includes("breath")) addSymptom("child-breathing");
    if (conceptText.includes("feeding") || conceptText.includes("drowsy") || conceptText.includes("dehydrat")) addSymptom("child-dehydration");
    if (conceptText.includes("rash")) addSymptom("child-rash");
    if (conceptText.includes("vomit") || conceptText.includes("diarrhea") || conceptText.includes("loose")) addSymptom("child-vomit-diarrhea");
  }

  if (intake.urgency === "emergency") {
    byId("severity").value = "8";
    byId("onset").value = "hours";
  } else if (intake.urgency === "routine") {
    byId("severity").value = "4";
  } else {
    byId("severity").value = "6";
  }
  severityValue.textContent = byId("severity").value;
}

function startGuidedQa(intake = null) {
  const text = symptomInput.value.trim();
  const inference = inferFromText(text);
  state.medicalIntake = intake;
  byId("symptomWords").textContent = text;
  state.categoryId = inference.categoryId;
  state.selectedSymptoms = new Set(inference.matchedSymptoms);
  state.selectedQuestions.clear();
  state.warningAnswer = "";
  applyMedicalIntake(intake);

  if (!text) {
    renderGuidedQuestions();
    detectedReason.textContent = "Start by typing symptoms. I selected the most safety-sensitive area until more detail is available.";
    return;
  }

  renderGuidedQuestions();
}

function showRecommendation() {
  inferHiddenRoutingDefaults();
  renderResults(assess());
  showScreen("results");
}

function showScreen(name) {
  const screens = {
    symptoms: symptomScreen,
    questions: questionScreen,
    results: resultsScreen,
  };
  Object.values(screens).forEach((screen) => screen?.classList.remove("active"));
  screens[name]?.classList.add("active");

  updateProgress(name);
  const heading = screens[name]?.querySelector("h1");
  heading?.focus({ preventScroll: true });
  const skipLink = document.querySelector(".skip-link");
  if (heading && skipLink) skipLink.href = `#${heading.id}`;
  window.scrollTo?.({ top: 0, behavior: "instant" });
}

function updateLiveIntakeSummary() {
  const text = symptomInput.value.trim();
  const route = byId("liveRoutePreview");
  const safety = byId("liveSafetyPreview");
  if (!route || !safety) return;
  const details = byId("liveSummaryDetails");

  if (!text) {
    details?.classList.add("hidden");
    route.textContent = "";
    safety.textContent = "";
    return;
  }

  details?.classList.remove("hidden");
  const prediction = inferFromText(text);
  const category = categories.find((item) => item.id === prediction.categoryId) || categories.find((item) => item.id === "general");
  route.textContent = `${category?.specialty || "General Medicine"} · to confirm`;
  const emergency = Boolean(detectEmergency(text));
  safety.textContent = emergency
    ? "Possible emergency · call 112 now"
    : "Not assessed yet · answer the safety questions next";
}

function updateProgress(name) {
  const steps = [
    "progressSymptoms",
    "progressQuestions",
    "progressResults",
  ];
  const activeIndex = name === "symptoms" ? 0 : name === "questions" ? 1 : 2;
  steps.forEach((id, index) => {
    const element = byId(id);
    if (!element) return;
    element.classList.toggle("active", index === activeIndex);
    element.classList.toggle("complete", index < activeIndex);
    if (index === activeIndex) element.setAttribute("aria-current", "step");
    else element.removeAttribute("aria-current");
  });
  const currentLabel = byId(steps[activeIndex]).textContent;
  byId("mobileProgress").textContent = `Step ${activeIndex + 1} of ${steps.length} · ${currentLabel}`;
}

function inferHiddenRoutingDefaults() {
  const text = normalizeText(symptomInput.value || "");
  const selectedQuestionIds = selectedQuestionObjects().map((question) => question.id);
  const selectedSymptomIds = selectedSymptomObjects().map((symptom) => symptom.id);
  const sudden = text.includes("sudden") || selectedQuestionIds.includes("sudden") || selectedQuestionIds.includes("suddenChest");
  const emergencySignal =
    Boolean(currentEmergency()) ||
    selectedSymptomObjects().some((symptom) => symptom.redFlag) ||
    selectedQuestionObjects().some((question) => question.risk >= 4);
  const functionalLimitSignal =
    selectedSymptomIds.includes("walking") ||
    selectedQuestionIds.includes("cannotWalk");
  const directedSpecialtySignal = state.categoryId !== "general" && selectedSymptomIds.length > 0;

  byId("onset").value = sudden ? "hours" : "days";
  byId("severity").value =
    emergencySignal ? "8" : functionalLimitSignal || directedSpecialtySignal || selectedSymptomIds.length + selectedQuestionIds.length >= 3 ? "5" : "4";
  severityValue.textContent = byId("severity").value;
  byId("ageGroup").value = "adult";
  byId("budget").value = "balanced";
  distancePreference.value = emergencySignal ? "nearby" : "balanced";
  syncDistanceBar();
}

function selectedSymptomObjects() {
  return activeCategory().symptoms.filter((symptom) => state.selectedSymptoms.has(symptom.id));
}

function selectedQuestionObjects() {
  return activeCategory().questions.filter((question) => state.selectedQuestions.has(question.id));
}

function assess() {
  const category = activeCategory();
  const selectedSymptoms = selectedSymptomObjects();
  const selectedQuestions = selectedQuestionObjects();
  const severityScore = Number(severity.value);
  const onset = byId("onset").value;
  const ageGroup = byId("ageGroup").value;

  const symptomRisk = selectedSymptoms.reduce((sum, symptom) => sum + symptom.weight, 0);
  const questionRisk = selectedQuestions.reduce((sum, question) => sum + question.risk, 0);
  const hasRedFlag = selectedSymptoms.some((symptom) => symptom.redFlag) || selectedQuestions.some((question) => question.risk >= 5);
  const sudden = onset === "minutes" || onset === "hours";
  const ageBoost = ageGroup === "older" ? 2 : ageGroup === "child" ? 1 : 0;
  const riskScore = symptomRisk + questionRisk + severityScore + ageBoost + (sudden ? 2 : 0);

  const emergency = currentEmergency();
  const warned = selectedQuestions.includes(warningSignQuestion);
  const crisis =
    emergency?.id === "self-harm" ||
    selectedSymptoms.some((symptom) => symptom.id === "self-harm") ||
    selectedQuestions.some((question) => question.id === "unsafe");
  const unrecognized =
    !emergency &&
    !selectedSymptoms.length &&
    !selectedQuestions.length &&
    !state.medicalIntake?.understood_symptoms?.length &&
    !inferFromText(symptomInput.value || "").recognized;

  let level = "routine";
  if (emergency || (hasRedFlag && sudden) || severityScore >= 8 || riskScore >= 18) {
    level = "emergency";
  } else if (unrecognized || hasRedFlag || severityScore >= 5 || riskScore >= 10) {
    level = "soon";
  }

  const careText = {
    emergency: {
      title: "Emergency care recommended now",
      body:
        "What you told us could be an emergency. Call 112 for emergency help, or 108 for an ambulance where available, or go to the nearest emergency department now.",
    },
    soon: {
      title: `See ${doctorNames[category.id]} within 1 to 3 days.`,
      body:
        "Your symptoms deserve timely medical review. A specialist or urgent clinic is a better match than a routine appointment, especially if symptoms worsen.",
    },
    routine: {
      title: `See ${doctorNames[category.id]} at a routine visit.`,
      body:
        "Your answers do not point to anything urgent. Start with a clinic or family doctor, and get urgent care if new or severe symptoms appear.",
    },
    crisis: {
      title: "Please get support right now",
      body:
        "You are not alone, and help is available. Call Tele-MANAS on 14416 for free mental health support, or 112 if anyone is in immediate danger. If you can, stay with someone you trust and move away from anything that could cause harm.",
    },
    unrecognized: {
      title: "We could not understand these symptoms well enough",
      body:
        "Call 112 now if there is trouble breathing, chest pain, fainting or confusion, weakness on one side, heavy bleeding, poisoning, or thoughts of self-harm. Otherwise, see a General Physician soon, or press Edit symptoms and describe them in different words.",
    },
  };
  const careKey = level === "emergency" && crisis ? "crisis" : unrecognized ? "unrecognized" : level;
  const careCalls = {
    crisis: [["14416", "Call Tele-MANAS 14416"], ["112", "Call 112"]],
    emergency: [["112", "Call 112"], ["108", "Call 108 ambulance"]],
    unrecognized: [["112", "Call 112"]],
  };

  const categorySpecialty = category.displaySpecialty || category.specialty;
  const backupSpecialty = level === "routine" ? "Primary Care / General Physician" : "Emergency Medicine";

  const assessment = {
    category,
    selectedSymptoms,
    selectedQuestions,
    severityScore,
    onset,
    ageGroup,
    riskScore,
    level,
    specialty: level === "emergency" ? "Emergency Medicine + " + categorySpecialty : categorySpecialty,
    backupSpecialty,
    emergency,
    unrecognized,
    care: { ...careText[careKey], calls: [...(careCalls[careKey] || []), ...(careKey === "emergency" && warned ? [["14416", "Mental health support 14416"]] : [])] },
  };
  assessment.differentials = predictDifferentials(assessment);
  assessment.routingReasons = routingReasons(assessment);
  assessment.routingConfidence = routingConfidence(assessment);
  return assessment;
}

function routingReasons(assessment) {
  const reasons = [];
  const symptomLabels = assessment.selectedSymptoms.map((symptom) => symptom.label.toLowerCase());
  const questionLabels = assessment.selectedQuestions.map((question) => question.label.toLowerCase());

  if (assessment.level === "emergency") reasons.push("Emergency level selected because red-flag or high-severity answers were present.");
  if (assessment.category.id === "neuro") reasons.push("Neurology route because symptoms involve weakness, numbness, seizure, headache, balance, or one-sided changes.");
  if (assessment.category.id === "heart") reasons.push("Cardiology route because symptoms involve chest pressure, breathlessness, palpitations, or exertional worsening.");
  if (assessment.category.id === "bone") reasons.push("Orthopedics route because symptoms involve injury, joint/back pain, walking difficulty, or limb trauma.");
  if (assessment.category.id === "mental") reasons.push("Psychiatry route because symptoms involve mood, panic, confusion, unsafe thoughts, or sleep/behavior changes.");
  if (assessment.category.id === "stomach") reasons.push("Gastroenterology route because symptoms involve abdominal pain, vomiting, diarrhea, blood, or dehydration.");
  if (assessment.category.id === "dental") reasons.push("Dentist route because symptoms involve tooth, gum, chewing pain, dental injury, or possible dental infection.");
  if (assessment.category.id === "ent") reasons.push("ENT route because symptoms involve ear, nose, throat, sinus, hearing, voice, or nosebleed concerns.");
  if (assessment.category.id === "eye") reasons.push("Ophthalmology route because symptoms involve eye pain, redness, injury, or vision changes.");
  if (assessment.category.id === "skin") reasons.push("Dermatology route because symptoms involve rash, itching, acne, hair/nail changes, burns, or skin infection.");
  if (assessment.category.id === "lung") reasons.push("Pulmonology route because symptoms involve cough, wheezing, asthma-like symptoms, or breathing difficulty.");
  if (assessment.category.id === "urinary") reasons.push("Urology route because symptoms involve urination, bladder, blood in urine, kidney stone pain, or urine retention.");
  if (assessment.category.id === "women") reasons.push("Gynecology/obstetrics route because symptoms involve pregnancy, periods, pelvic pain, or vaginal symptoms.");
  if (assessment.category.id === "child") reasons.push("Pediatrics route because the symptoms are described for a baby or child.");
  if (assessment.category.id === "general") reasons.push("General physician route because symptoms are unclear, mixed, or outside this prototype's specialty scope.");
  if (symptomLabels.some((label) => label.includes("sudden") || label.includes("paralysis") || label.includes("facial"))) {
    reasons.push("Fast escalation because sudden weakness/facial or one-sided symptoms can be time-sensitive.");
  }
  if (questionLabels.some((label) => label.includes("trouble breathing"))) {
    reasons.push("Breathing concern increases urgency regardless of the suspected body system.");
  }

  return reasons.slice(0, 4);
}

function routingConfidence(assessment) {
  const signalCount = assessment.selectedSymptoms.length + assessment.selectedQuestions.length;
  if (assessment.level === "emergency" && assessment.riskScore >= 14) return "high";
  if (signalCount >= 4 || assessment.riskScore >= 10) return "medium";
  return "low";
}

function predictDifferentials(assessment) {
  const text = normalizeText(symptomInput.value || "");
  const selectedSymptomIds = new Set(assessment.selectedSymptoms.map((symptom) => symptom.id));
  const selectedQuestionIds = new Set(assessment.selectedQuestions.map((question) => question.id));
  const severityBoost = { routine: 0, soon: 2, emergency: 4 };

  return conditionBank
    .map((condition) => {
      const categoryScore = condition.categoryId === assessment.category.id ? 8 : -4;
      const symptomScore = condition.symptoms.reduce((sum, id) => sum + (selectedSymptomIds.has(id) ? 5 : 0), 0);
      const questionScore = condition.questions.reduce((sum, id) => sum + (selectedQuestionIds.has(id) ? 4 : 0), 0);
      const phraseScore = condition.phrases.reduce((sum, phrase) => sum + (text.includes(phrase) ? 3 : 0), 0);
      const severityScore = condition.severity === assessment.level ? severityBoost[assessment.level] : 0;
      return {
        ...condition,
        score: categoryScore + symptomScore + questionScore + phraseScore + severityScore,
      };
    })
    .filter((condition) => condition.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

function providerFit(provider, assessment) {
  const city = byId("location").value;
  const budget = byId("budget").value;
  const levelRank = { routine: 1, soon: 2, emergency: 3 };
  const neededRank = levelRank[assessment.level];
  const providerRank = levelRank[provider.level];
  const specialtyFit =
    provider.specialties.includes(assessment.category.specialty) ||
    provider.specialties.includes("Emergency Medicine") ||
    provider.specialties.includes("Primary Care");
  const locationFit = city === "any" || provider.city === city;
  const levelFit = assessment.level === provider.level ? 24 : providerRank > neededRank ? 8 : -8;
  const quality = provider.doctorQuality * 8 + provider.hospitalQuality * 5;
  const costWeight = budget === "budget" ? 1200 : budget === "quality" ? 3200 : 2000;
  const qualityBoost = budget === "quality" ? provider.hospitalQuality * 8 : 0;
  const costPenalty = provider.costLow / costWeight;

  return (specialtyFit ? 22 : 0) + (locationFit ? 16 : -10) + levelFit + quality + qualityBoost - costPenalty;
}

function matchingProviders(assessment) {
  const city = byId("location").value;
  let matched = providers
    .filter((provider) => city === "any" || provider.city === city)
    .filter((provider) => levelEligible(provider.level, assessment.level))
    .filter(
      (provider) =>
        provider.specialties.includes(assessment.category.specialty) ||
        provider.specialties.includes("Emergency Medicine") ||
        provider.specialties.includes("Primary Care"),
    );

  if (!matched.length) {
    matched = providers
      .filter((provider) => levelEligible(provider.level, assessment.level))
      .filter((provider) =>
        provider.specialties.includes(assessment.category.specialty) ||
        provider.specialties.includes("Emergency Medicine") ||
        provider.specialties.includes("Primary Care"),
      );
  }

  matched = matched.map((provider) => ({ ...provider, fit: providerFit(provider, assessment) }));
  return sortMatched(matched).slice(0, 5);
}

function levelEligible(providerLevel, neededLevel) {
  if (neededLevel === "emergency") return providerLevel === "emergency";
  if (neededLevel === "soon") return providerLevel === "soon" || providerLevel === "routine";
  return providerLevel === "routine";
}

function sortMatched(list) {
  const sort = sortProviders.value;
  return [...list].sort((a, b) => {
    if (sort === "cost") return a.costLow - b.costLow;
    if (sort === "rating") return b.doctorQuality - a.doctorQuality;
    return b.fit - a.fit;
  });
}

function howSoon(level) {
  return { emergency: "Emergency care now", soon: "Within 1 to 3 days", routine: "Routine visit" }[level] || "Ask the clinic";
}

// Finishes the sentence "See …".
const doctorNames = {
  neuro: "a neurologist",
  heart: "a heart doctor",
  bone: "an orthopedic doctor",
  mental: "a mental health doctor",
  stomach: "a stomach specialist",
  dental: "a dentist",
  ent: "an ear, nose and throat doctor",
  eye: "an eye doctor",
  skin: "a skin doctor",
  lung: "a lung doctor",
  urinary: "a urologist",
  women: "a gynecologist",
  child: "a children’s doctor",
  general: "a General Physician",
};

const loadingRows = `<div class="loading-row" aria-hidden="true"><i></i><i></i><i></i></div>`.repeat(3);

// The self-harm message stays short and human, without a specialty label.
function careIsMedical(assessment) {
  return assessment.care.calls[0]?.[0] !== "14416";
}

function renderResults(assessment) {
  state.lastAssessment = assessment;
  emptyState.classList.add("hidden");
  results.classList.remove("hidden");
  byId("resultWords").textContent = symptomInput.value.trim();

  const triageCard = byId("triageCard");
  triageCard.className = `triage-card ${assessment.level}`;
  triageCard.innerHTML = `
    <div class="triage-copy">
      <h2>${assessment.care.title}</h2>
      <p>${assessment.care.body}</p>
      ${assessment.level === "emergency" && careIsMedical(assessment) ? `<p class="who-to-see">Who to see: <strong>${assessment.specialty}</strong></p>` : ""}
      ${assessment.care.calls.length ? `<div class="triage-calls">${assessment.care.calls.map(([number, label]) => `<a class="triage-call" href="tel:${number}">${label}</a>`).join("")}</div>` : ""}
    </div>
  `;

  byId("confidenceCard").innerHTML = `
    <div class="confidence-heading">
      <strong>How to read this suggestion</strong>
      <span>${routingUncertainty(assessment.routingConfidence)}</span>
    </div>
    <p class="routing-limit">This is a symptom-based suggestion, not a measured probability or a diagnosis. A clinician needs to assess your symptoms.</p>
  `;

  byId("explainCard").innerHTML = `
    <strong>Why we suggest this</strong>
    <ul>${explainableReasons(assessment).map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}</ul>
    <p>Possible causes considered: ${escapeHtml(assessment.differentials.map((condition) => condition.name).join(", ") || "clinician review needed")}.</p>
  `;

  const key = mapsApiKey.value.trim();
  if (key) {
    placesStatus.textContent = "Finding places near you…";
    providerList.innerHTML = loadingRows;
    withTimeLimit(Promise.race([renderLivePlaces(assessment, key), mapsKeyRefused]), 12000).catch((error) => {
      placesStatus.textContent = "We could not load a live list just now. Use these Google Maps searches to compare places near you.";
      renderMapsFallback(assessment);
    });
    return;
  }

  placesStatus.textContent =
    "Use these Google Maps searches to compare places near you. Check opening hours, ratings and fees with the clinic.";
  renderMapsFallback(assessment);
  localStorage.setItem("carematch:lastAssessment", JSON.stringify(assessmentSnapshot()));
}

// Google reports a refused key only through this global callback; searches then never answer.
const mapsKeyRefused = new Promise((resolve, reject) => {
  window.gm_authFailure = () => reject(new Error("Google Maps refused this key."));
});
mapsKeyRefused.catch(() => {});

function withTimeLimit(promise, milliseconds) {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Google Maps took too long to answer.")), milliseconds);
    promise.then(resolve, reject).finally(() => window.clearTimeout(timer));
  });
}

function renderMapsFallback(assessment) {
  const matches = mapsRecommendations(assessment);
  providerList.innerHTML = matches
    .map(
      (item) => `
      <article class="provider-card">
        <div class="provider-main">
          <h3>${item.title}</h3>
          <p><strong>${item.query}</strong></p>
          <p>${item.note}</p>
          <div class="meta-row">
            <span class="tag">${howSoon(item.level)}</span>
            <span class="tag">${item.radius}</span>
            <span class="tag">${item.tier}</span>
            <span class="tag">${item.specialty}</span>
          </div>
        </div>
        <div class="map-actions">
          <a class="map-link" href="${item.searchUrl}" target="_self">View on Maps</a>
          <a class="map-link" href="${item.directionsUrl}" target="_self">Directions</a>
        </div>
        <div class="provider-score">
          <span class="score">${item.priority}</span>
          <span class="cost"><small>Typical cost</small>${item.cost}</span>
        </div>
      </article>
    `,
    )
    .join("");
}

function routingUncertainty(confidence) {
  if (confidence === "high") return "The selected symptoms point toward this care area, but other explanations are possible.";
  if (confidence === "medium") return "The selected symptoms overlap more than one care area, so this suggestion is provisional.";
  return "There is limited or mixed information to identify a care area. A clinician can help clarify the next step.";
}

function explainableReasons(assessment) {
  const reasons = [];
  const symptomText = assessment.selectedSymptoms.map((symptom) => symptom.label.toLowerCase()).join(", ");
  if (assessment.emergency) reasons.push(`Your description mentions ${assessment.emergency.label}, which can need emergency care.`);
  if (assessment.unrecognized) reasons.push("Your words did not match any symptoms this tool knows, so it cannot judge how urgent this is.");
  if (symptomText) reasons.push(`Symptoms selected: ${symptomText}.`);
  if (assessment.level === "emergency") {
    reasons.push("Emergency red flags or high-severity answers were prioritized before specialty routing.");
  } else if (!assessment.unrecognized) {
    reasons.push("No immediate emergency route was selected from the confirmed answers.");
  }
  reasons.push(`${assessment.specialty} is the best route for the current symptom pattern.`);
  if (assessment.category.id === "general") {
    reasons.push("Symptoms are mixed or unclear, so a General Physician is safer as the first step.");
  }
  return reasons.slice(0, 4);
}

async function renderLivePlaces(assessment, key) {
  await ensureGoogleMaps(key);
  const routes = mapsRecommendations(assessment);
  const origin = await resolveSearchOrigin();
  const placeGroups = await Promise.all(routes.map((route) => textSearchPlaces(route, origin)));
  const places = await sortPlacesByDistance(dedupePlaces(placeGroups.flat()), origin).then((items) => items.slice(0, 9));

  if (!places.length) {
    throw new Error("No live Places results came back for this location.");
  }

  placesStatus.textContent = origin
    ? `Places from Google near ${origin.label}. Distances are approximate unless marked as driving. Call to check they are open and can see you before you travel.`
    : "Places, ratings and opening hours come from Google. Call to check they are open and can see you before you travel.";
  providerList.innerHTML = places
    .map(
      (place, index) => `
      <article class="provider-card">
        <div class="provider-main">
          <h3>${escapeHtml(place.name)}</h3>
          <p><strong>${escapeHtml(place.routeTitle)}</strong></p>
          <p>${escapeHtml(place.address || "Address not available from Places result.")}</p>
          <div class="meta-row">
            <span class="tag">${howSoon(place.level)}</span>
            <span class="tag">${escapeHtml(place.specialty)}</span>
            <span class="tag">${escapeHtml(place.distanceText || "distance unavailable")}</span>
            <span class="tag">${place.openNow}</span>
            <span class="tag">${place.reviewText}</span>
          </div>
        </div>
        <div class="map-actions">
          <a class="map-link" href="${place.mapsUrl}" target="_self">View on Maps</a>
          <a class="map-link" href="${place.directionsUrl}" target="_self">Directions</a>
        </div>
        <div class="provider-score">
          <span class="score">#${index + 1}</span>
          <span class="cost"><small>Typical cost, not this clinic’s price</small>${escapeHtml(place.estimatedCost)}</span>
          <span class="fine-print">Google rating: ${place.ratingText}. ${escapeHtml(place.distanceNote || "Confirm emergency/OPD availability by phone.")}</span>
        </div>
      </article>
    `,
    )
    .join("");
  localStorage.setItem("carematch:lastAssessment", JSON.stringify(assessmentSnapshot()));
}

function ensureGoogleMaps(key) {
  if (window.google?.maps?.places?.Place) {
    setupPlacesService();
    return Promise.resolve();
  }
  if (mapsLoadPromise) return mapsLoadPromise;

  mapsLoadPromise = new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      reject(new Error("Google Maps took too long to load."));
    }, 7000);
    window.__carematchMapsReady = () => {
      window.clearTimeout(timeout);
      try {
        setupPlacesService();
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&loading=async&callback=__carematchMapsReady`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("Could not load Google Maps JavaScript API. Check the key, billing, Places API, and browser/network access."));
    };
    document.head.appendChild(script);
  });

  return mapsLoadPromise;
}

function setupPlacesService() {
  if (placeClass) return;
  placeClass = google.maps.places.Place;
  if (!placeClass) throw new Error("Google Places could not be initialized.");
  geocoder = new google.maps.Geocoder();
}

function searchRadiusMeters() {
  const preference = distancePreference.value;
  if (preference === "wide") return 25000;
  if (preference === "balanced") return 10000;
  return 5000;
}

async function resolveSearchOrigin() {
  const place = normalizedPlace();
  if (place.coords) return { label: "your current location", coords: place.coords };
  if (/^near me(?:, India)?$/i.test(place.label)) return null;
  if (!geocoder) return null;

  return new Promise((resolve) => {
    geocoder.geocode({ address: place.label, region: "in" }, (results, status) => {
      if (status !== "OK" || !results?.[0]?.geometry?.location) {
        resolve(null);
        return;
      }
      const result = results[0];
      const location = result.geometry.location;
      resolve({
        label: result.formatted_address || place.label,
        coords: { lat: location.lat(), lng: location.lng() },
      });
    });
  });
}

async function textSearchPlaces(route, origin) {
  const request = {
    textQuery: origin ? route.baseQuery : route.query,
    region: "in",
    fields: ["id", "displayName", "formattedAddress", "addressComponents", "location", "types", "rating", "userRatingCount", "currentOpeningHours", "utcOffsetMinutes", "businessStatus"],
    maxResultCount: 5,
  };
  if (origin) request.locationBias = { center: origin.coords, radius: searchRadiusMeters() };

  // Let API errors reach the fallback handler instead of treating denied requests as empty searches.
  const { places = [] } = await placeClass.searchByText(request);
  const available = places.filter((place) => place.businessStatus !== "CLOSED_PERMANENTLY" && !isClearlyOutsideIndia(place));
  const indiaResults = available.filter(isIndiaPlace);
  const scopedResults = indiaResults.length ? indiaResults : available;
  return Promise.all(scopedResults.slice(0, 5).map(async (place) => {
    let isOpen;
    if (typeof place.isOpen === "function" && place.currentOpeningHours && Number.isFinite(place.utcOffsetMinutes)) {
      try {
        isOpen = await place.isOpen();
      } catch {
        // Missing hours must not hide an otherwise useful provider.
      }
    }
    return {
      id: place.id,
      placeId: place.id,
      name: place.displayName || "Unnamed place",
      address: place.formattedAddress || "",
      types: place.types || [],
      coords: place.location ? { lat: place.location.lat(), lng: place.location.lng() } : null,
      rating: place.rating,
      reviews: place.userRatingCount,
      openNow: isOpen === true ? "Open now" : isOpen === false ? "May be closed" : "Hours unknown",
      level: route.level,
      specialty: route.specialty,
      routeTitle: route.title,
      routeQuery: route.baseQuery || route.query,
      estimatedCost: route.cost,
      fitRank: route.fitRank,
      mapsUrl: googlePlaceSearchUrl(place),
      directionsUrl: googlePlaceDirectionsUrl(place),
    };
  }));
}

function straightLineDistanceMeters(from, to) {
  const earthRadiusMeters = 6371000;
  const lat1 = (from.lat * Math.PI) / 180;
  const lat2 = (to.lat * Math.PI) / 180;
  const deltaLat = ((to.lat - from.lat) * Math.PI) / 180;
  const deltaLng = ((to.lng - from.lng) * Math.PI) / 180;
  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);
  return earthRadiusMeters * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function distanceText(meters, approximate = false) {
  if (!Number.isFinite(meters)) return "distance unavailable";
  const value = meters >= 10000 ? `${Math.round(meters / 1000)} km` : `${(meters / 1000).toFixed(1)} km`;
  return approximate ? `about ${value}` : value;
}

function fallbackDistanceSort(places, origin) {
  return places.map((place) => {
    const meters = place.coords ? straightLineDistanceMeters(origin.coords, place.coords) : Number.POSITIVE_INFINITY;
    return {
      ...place,
      distanceMeters: meters,
      distanceText: distanceText(meters, true),
      distanceNote: "Approximate straight-line distance shown. Confirm travel time and availability before going.",
    };
  });
}

async function sortPlacesByDistance(places, origin) {
  if (!origin || !places.length) return places;

  const placesWithCoords = places.filter((place) => place.coords);
  const placesWithoutCoords = places.filter((place) => !place.coords);
  let measuredPlaces = [];

  if (placesWithCoords.length) {
    try {
      const { RouteMatrix } = await google.maps.importLibrary("routes");
      const { matrix } = await RouteMatrix.computeRouteMatrix({
        origins: [origin.coords],
        destinations: placesWithCoords.map((place) => place.coords),
        travelMode: "DRIVING",
        fields: ["distanceMeters", "condition"],
      });
      const elements = matrix.rows?.[0]?.items || [];
      measuredPlaces = placesWithCoords.map((place, index) => {
        const element = elements[index];
        const approximate = element?.condition !== "ROUTE_EXISTS" || !Number.isFinite(element.distanceMeters);
        const meters = approximate ? straightLineDistanceMeters(origin.coords, place.coords) : element.distanceMeters;
        return {
          ...place,
          distanceMeters: meters,
          distanceText: approximate ? distanceText(meters, true) : `${distanceText(meters)} driving`,
          distanceNote: approximate
            ? "Approximate straight-line distance shown. Confirm travel time and availability before going."
            : `Driving distance from ${origin.label}. Confirm emergency/OPD availability by phone.`,
        };
      });
    } catch {
      // Routes API can be unavailable even when Places works; keep approximate distances useful.
    }
  }

  if (!measuredPlaces.length) measuredPlaces = fallbackDistanceSort(placesWithCoords, origin);
  const allPlaces = [...measuredPlaces, ...placesWithoutCoords];
  const radiusMeters = searchRadiusMeters();
  const preference = distancePreference.value;
  const rankedPlaces = sortRankedPlaces(allPlaces, preference);
  const inRadiusPlaces = rankedPlaces.filter((place) => Number.isFinite(place.distanceMeters) && place.distanceMeters <= radiusMeters);
  const outsideRadiusPlaces = rankedPlaces.filter((place) => !inRadiusPlaces.includes(place));
  const candidatePlaces = inRadiusPlaces.length
    ? [...inRadiusPlaces, ...outsideRadiusPlaces].slice(0, 9)
    : rankedPlaces.slice(0, 9);

  return candidatePlaces;
}

function sortRankedPlaces(places, preference) {
  return [...places].sort((a, b) => {
    const distanceA = a.distanceMeters ?? Number.POSITIVE_INFINITY;
    const distanceB = b.distanceMeters ?? Number.POSITIVE_INFINITY;
    if (preference === "nearby") {
      const distanceDelta = distanceA - distanceB;
      if (Math.abs(distanceDelta) > 50) return distanceDelta;
      return livePlaceQualityScore(b) - livePlaceQualityScore(a);
    }

    const qualityA = livePlaceQualityScore(a);
    const qualityB = livePlaceQualityScore(b);
    if (preference === "balanced") return qualityB - distanceB / 1200 - (qualityA - distanceA / 1200);
    return qualityB - distanceB / 3500 - (qualityA - distanceA / 3500);
  });
}

const specialtySearchAliases = {
  Dentistry: ["dental", "dentist", "tooth", "oral", "orthodont", "endodont"],
  ENT: ["ent", "ear", "nose", "throat", "hearing", "sinus"],
  Ophthalmology: ["eye", "ophthalm", "vision", "retina", "optical"],
  Dermatology: ["skin", "derma", "cosmetology", "hair"],
  Pulmonology: ["chest", "lung", "pulmon", "respiratory", "asthma"],
  Urology: ["uro", "urology", "kidney", "urinary"],
  Pediatrics: ["child", "children", "pediatric", "paediatric", "kids"],
  "Obstetrics and Gynaecology": ["gyn", "gynaec", "gynec", "obstetric", "maternity", "women"],
  Gastroenterology: ["gastro", "digestive", "liver", "endoscopy", "stomach"],
  Cardiology: ["cardio", "heart", "cardiac"],
  Neurology: ["neuro", "brain", "spine"],
  Orthopedics: ["ortho", "bone", "joint", "spine", "trauma"],
  Psychiatry: ["psychiat", "mental", "psychology", "counselling"],
  "Emergency Medicine": ["emergency", "casualty", "trauma", "24 hours"],
  GeneralMedicine: ["general", "family", "clinic", "physician", "multi"],
};

function livePlaceQualityScore(place) {
  const rating = place.rating || 0;
  const reviewScore = Math.min(place.reviews || 0, 1000) / 35;
  const openScore = place.openNow === "Open now" ? 5 : place.openNow === "May be closed" ? -3 : 0;
  return (place.fitRank || 0) + rating * 9 + reviewScore + openScore + specialtyMatchScore(place) + placeTypeScore(place);
}

function specialtyMatchScore(place) {
  const aliases = specialtySearchAliases[place.specialty] || [];
  const text = normalizeText(`${place.name || ""} ${place.address || ""} ${place.routeQuery || ""}`);
  const matches = aliases.filter((alias) => text.includes(alias)).length;
  if (matches >= 2) return 18;
  if (matches === 1) return 10;
  if (place.specialty !== "GeneralMedicine" && text.includes("multi")) return 3;
  return place.specialty === "GeneralMedicine" ? 6 : -6;
}

function placeTypeScore(place) {
  const types = new Set(place.types || []);
  let score = 0;
  if (types.has("hospital")) score += 8;
  if (types.has("doctor")) score += 7;
  if (types.has("dentist")) score += 10;
  if (types.has("health")) score += 4;
  if (types.has("pharmacy")) score -= 12;
  if (types.has("physiotherapist")) score -= 8;
  return score;
}

function dedupePlaces(places) {
  const seen = new Set();
  return places
    .filter((place) => {
      const key = place.id || `${place.name}-${place.address}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => {
      return livePlaceQualityScore(b) - livePlaceQualityScore(a);
    })
    .map((place) => ({
      ...place,
      ratingText: place.rating ? `${place.rating.toFixed(1)}/5` : "not listed",
      reviewText: place.reviews ? `${place.reviews.toLocaleString("en-IN")} reviews` : "reviews not listed",
    }));
}

function googlePlaceSearchUrl(place) {
  const query = `${place.displayName || place.name || ""} ${place.formattedAddress || place.formatted_address || place.vicinity || ""}`.trim();
  const placeId = place.id || place.placeId || place.place_id;
  const idPart = placeId ? `&query_place_id=${encodeURIComponent(placeId)}` : "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}${idPart}`;
}

function googlePlaceDirectionsUrl(place) {
  const query = `${place.displayName || place.name || ""} ${place.formattedAddress || place.formatted_address || place.vicinity || ""}`.trim();
  const placeId = place.id || place.placeId || place.place_id;
  const idPart = placeId ? `&destination_place_id=${encodeURIComponent(placeId)}` : "";
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}${idPart}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function mapsRecommendations(assessment) {
  const place = normalizedPlace();
  const locationPhrase = searchLocationPhrase(place);
  const specialty = assessment.category.id === "general" ? "General Physician" : assessment.category.specialty;
  const routes = routeTemplates(assessment, specialty);
  const sort = sortProviders.value;

  const sortedRoutes = [...routes].sort((a, b) => {
    if (sort === "cost") return a.costRank - b.costRank;
    if (sort === "rating") return b.qualityRank - a.qualityRank;
    return b.fitRank - a.fitRank;
  });

  return sortedRoutes.map((route, index) => {
    const query = providerSearchQuery(route.query, locationPhrase);
    return {
      ...route,
      priority: `#${index + 1}`,
      baseQuery: route.query,
      query,
      searchUrl: googleMapsSearchUrl(query),
      directionsUrl: googleMapsDirectionsUrl(query),
    };
  });
}

function providerSearchQuery(baseQuery, locationPhrase) {
  const phrase = (locationPhrase || "").trim();
  const preference = distancePreference.value;
  if (!phrase) return baseQuery;
  if (/^near me$/i.test(phrase)) {
    return preference === "wide" ? `${baseQuery} in and around me` : `${baseQuery} near me`;
  }
  return `${baseQuery} ${distancePhrase()} ${phrase}`;
}

function searchLocationPhrase(place) {
  if (place.coords) return `${place.coords.lat},${place.coords.lng}`;
  const label = (place.label || "").trim();
  if (!label || /^near me(?:,\s*india)?$/i.test(label)) return "near me";
  if (/^current location:/i.test(label)) return label.replace(/^current location:\s*/i, "").trim();
  return label;
}

function distancePhrase() {
  const preference = distancePreference.value;
  if (preference === "wide") return "in and around";
  if (preference === "balanced") return "near";
  return "closest to";
}

const distanceModes = [
  { value: "nearby", label: "Closest" },
  { value: "balanced", label: "Balanced" },
  { value: "wide", label: "Wider area" },
];

function syncDistanceBar() {
  const index = Math.max(0, distanceModes.findIndex((mode) => mode.value === distancePreference.value));
  const safeIndex = index === -1 ? 0 : index;
  distanceRange.value = String(safeIndex);
  distanceLabelOutput.value = distanceModes[safeIndex].label;
  distanceLabelOutput.textContent = distanceModes[safeIndex].label;
}

function setDistancePreferenceFromBar() {
  const mode = distanceModes[Number(distanceRange.value)] || distanceModes[0];
  distancePreference.value = mode.value;
  syncDistanceBar();
  if (state.lastAssessment) renderResults(state.lastAssessment);
}

function routeTemplates(assessment, specialty) {
  if (assessment.level === "emergency") {
    return [
      {
        title: "Nearest emergency hospital for red-flag symptoms",
        query: emergencyQuery(assessment),
        note: "Use this first for sudden paralysis, facial droop, severe chest pain, seizure, breathing trouble, or confusion. Do not wait for an OPD appointment.",
        level: "emergency",
        radius: distanceLabel("Nearest open ER"),
        tier: "Emergency / casualty",
        specialty: "Emergency Medicine",
        cost: emergencyCostRange(),
        fitRank: 100,
        costRank: 3,
        qualityRank: 95,
      },
      {
        title: `${specialty} emergency-capable hospital`,
        query: `${specialty} emergency hospital`,
        note: "Best when Maps shows a real emergency department plus the needed specialty. Check open status and call before travelling if possible.",
        level: "emergency",
        radius: distanceLabel("Nearby tertiary care"),
        tier: "Specialist emergency hospital",
        specialty,
        cost: emergencyCostRange(),
        fitRank: 92,
        costRank: 4,
        qualityRank: 100,
      },
      {
        title: "Government or medical college emergency option",
        query: `government hospital emergency ${specialty}`,
        note: "Often lower-cost and high-volume. Useful when budget matters, but compare distance and crowding on Maps.",
        level: "emergency",
        radius: distanceLabel("Public hospital search"),
        tier: "Lower-cost emergency",
        specialty: "Emergency Medicine",
        cost: "Rs. 0-Rs. 15,000+",
        fitRank: 82,
        costRank: 1,
        qualityRank: 75,
      },
    ];
  }

  if (assessment.category.id === "general") {
    return [
      {
        title: "General physician near you",
        query: "general physician clinic",
        note: "Best first stop when symptoms are mixed, unclear, or outside a single specialty pattern. Ask for an examination and referral if needed.",
        level: assessment.level,
        radius: distanceLabel("Within your locality"),
        tier: "Primary care",
        specialty: "General Physician",
        cost: "Rs. 300-Rs. 1,500",
        fitRank: 98,
        costRank: 1,
        qualityRank: 82,
      },
      {
        title: "Multi-speciality clinic with general medicine",
        query: "general medicine multi speciality clinic",
        note: "Useful if symptoms involve several body systems or may need basic tests before choosing a specialist.",
        level: assessment.level,
        radius: distanceLabel("Nearby clinic search"),
        tier: "General medicine OPD",
        specialty: "General Medicine",
        cost: "Rs. 800-Rs. 3,000",
        fitRank: 90,
        costRank: 2,
        qualityRank: 86,
      },
      {
        title: "Low-cost clinic or government PHC",
        query: "government primary health centre clinic",
        note: "Useful when cost is the main concern and symptoms are not obvious emergency signs. Check timings and reviews on Maps.",
        level: assessment.level,
        radius: distanceLabel("Public clinic search"),
        tier: "Budget clinic",
        specialty: "Primary Care",
        cost: "Rs. 0-Rs. 500",
        fitRank: 78,
        costRank: 0,
        qualityRank: 64,
      },
    ];
  }

  if (assessment.level === "soon") {
    return [
      {
        title: `${specialty} specialist near you`,
        query: `${specialty} doctor`,
        note: "Open the Maps list and compare doctor ratings, recent reviews, clinic distance, appointment hours, and call availability.",
        level: "soon",
        radius: distanceLabel("Within your locality"),
        tier: "Specialist OPD",
        specialty,
        cost: specialistCostRange(),
        fitRank: 96,
        costRank: 3,
        qualityRank: 92,
      },
      {
        title: "Urgent care or multi-speciality clinic",
        query: `urgent care clinic ${specialty}`,
        note: "Good for symptoms that should be seen in 24-72 hours but are not obvious emergency signs.",
        level: "soon",
        radius: distanceLabel("Nearby clinic search"),
        tier: "Urgent clinic",
        specialty,
        cost: "Rs. 800-Rs. 4,000",
        fitRank: 88,
        costRank: 2,
        qualityRank: 82,
      },
      {
        title: "Cost-conscious specialist route",
        query: `government hospital ${specialty} OPD`,
        note: "Better for lower consultation cost. Check OPD days, token timing, and crowd levels before going.",
        level: "soon",
        radius: distanceLabel("Public OPD search"),
        tier: "Government OPD",
        specialty,
        cost: "Rs. 0-Rs. 1,000",
        fitRank: 76,
        costRank: 1,
        qualityRank: 70,
      },
    ];
  }

  return [
    {
      title: "General physician or family clinic nearby",
      query: "general physician clinic",
      note: "Best first stop for mild symptoms, basic examination, and deciding whether a specialist is actually needed.",
      level: "routine",
      radius: distanceLabel("Closest clinics"),
      tier: "Primary care",
      specialty: "General Physician",
      cost: "Rs. 300-Rs. 1,500",
      fitRank: 96,
      costRank: 1,
      qualityRank: 78,
    },
    {
      title: `${specialty} OPD if symptoms keep recurring`,
      query: `${specialty} doctor clinic`,
      note: "Use this if the symptom pattern is repeated, unusual, or not improving after a primary-care visit.",
      level: "routine",
      radius: distanceLabel("Nearby specialist OPD"),
      tier: "Specialist OPD",
      specialty,
      cost: specialistCostRange(),
      fitRank: 84,
      costRank: 3,
      qualityRank: 88,
    },
    {
      title: "Low-cost clinic or government PHC",
      query: "government primary health centre clinic",
      note: "Useful when cost is the main concern and symptoms are mild. Check timings and reviews on Maps.",
      level: "routine",
      radius: distanceLabel("Public clinic search"),
      tier: "Budget clinic",
      specialty: "Primary Care",
      cost: "Rs. 0-Rs. 500",
      fitRank: 74,
      costRank: 0,
      qualityRank: 62,
    },
  ];
}

function distanceLabel(base) {
  const preference = distancePreference.value;
  if (preference === "wide") return `${base} · wider area`;
  if (preference === "balanced") return `${base} · balanced`;
  return `${base} · nearest first`;
}

function emergencyQuery(assessment) {
  if (assessment.category.id === "neuro") return "stroke emergency hospital";
  if (assessment.category.id === "heart") return "cardiac emergency hospital";
  if (assessment.category.id === "bone") return "trauma emergency hospital";
  if (assessment.category.id === "mental") return "psychiatric emergency hospital";
  return "emergency hospital";
}

function specialistCostRange() {
  return "Rs. 700-Rs. 3,500";
}

function emergencyCostRange() {
  return "Rs. 5,000-Rs. 1,00,000+";
}

function normalizedPlace() {
  const raw = byId("location").value.trim();
  if (raw.startsWith("Current location:")) {
    const parts = raw.replace("Current location:", "").split(",").map((part) => Number(part.trim()));
    if (parts.length === 2 && parts.every((part) => Number.isFinite(part))) {
      return { label: raw, coords: { lat: parts[0], lng: parts[1] } };
    }
  }
  if (!raw) return { label: "India" };
  if (/^\d{6}$/.test(raw)) return { label: `${raw}, India` };
  if (/\bindia\b/i.test(raw)) return { label: raw };
  return { label: `${raw}, India` };
}

function setSearchLocation(value) {
  const cleanValue = value.trim() || "near me";
  byId("location").value = cleanValue;
  if (addressInput) addressInput.value = cleanValue;
}

function applyManualAddress() {
  setSearchLocation(addressInput.value);
  if (state.lastAssessment) renderResults(state.lastAssessment);
}

function isIndiaPlace(place) {
  const country = place.addressComponents?.find((component) => component.types?.includes("country"));
  if (country) return country.shortText === "IN";
  const address = `${place.formattedAddress || place.formatted_address || ""} ${place.vicinity || ""}`.toLowerCase();
  return (
    address.includes("india") ||
    address.includes("telangana") ||
    address.includes("andhra pradesh") ||
    address.includes("maharashtra") ||
    address.includes("karnataka") ||
    address.includes("tamil nadu") ||
    address.includes("delhi") ||
    address.includes("west bengal") ||
    address.includes("kerala") ||
    address.includes("uttar pradesh") ||
    address.includes("gujarat") ||
    address.includes("rajasthan")
  );
}

function isClearlyOutsideIndia(place) {
  const country = place.addressComponents?.find((component) => component.types?.includes("country"));
  if (country) return country.shortText !== "IN";
  const address = `${place.formattedAddress || place.formatted_address || ""} ${place.vicinity || ""}`.toLowerCase();
  return (
    address.includes("usa") ||
    address.includes("united states") ||
    address.includes("canada") ||
    address.includes("united kingdom") ||
    address.includes("australia")
  );
}

function googleMapsSearchUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function googleMapsDirectionsUrl(query) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

function assessmentSnapshot() {
  return {
    categoryId: state.categoryId,
    selectedSymptoms: [...state.selectedSymptoms],
    selectedQuestions: [...state.selectedQuestions],
    severity: severity.value,
    onset: byId("onset").value,
    ageGroup: byId("ageGroup").value,
    location: byId("location").value,
    budget: byId("budget").value,
    distancePreference: distancePreference.value,
    symptomText: symptomInput.value,
  };
}

function providerTier(provider) {
  if (provider.level === "emergency" && provider.costHigh >= 80000) return "Corporate tertiary hospital";
  if (provider.level === "emergency") return "Emergency hospital";
  if (provider.level === "soon") return "Specialist OPD / urgent care";
  if (provider.costLow <= 500) return "Budget clinic";
  return "Clinic / general physician";
}

function restoreSnapshot() {
  const raw = localStorage.getItem("carematch:lastAssessment");
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    if (Object.hasOwn(saved, "mapsApiKey")) {
      delete saved.mapsApiKey;
      localStorage.setItem("carematch:lastAssessment", JSON.stringify(saved));
    }
    state.categoryId = saved.categoryId || "neuro";
    state.selectedSymptoms = new Set(saved.selectedSymptoms || []);
    state.selectedQuestions = new Set(saved.selectedQuestions || []);
    if (state.selectedQuestions.has(warningSignQuestion.id)) state.warningAnswer = "yes";
    severity.value = saved.severity || "4";
    severityValue.textContent = severity.value;
    byId("onset").value = saved.onset || "days";
    byId("ageGroup").value = saved.ageGroup || "adult";
    setSearchLocation(saved.location || "near me");
    byId("budget").value = saved.budget || "balanced";
    distancePreference.value = saved.distancePreference || "nearby";
    syncDistanceBar();
    symptomInput.value = saved.symptomText || saved.notes || "";
    if (symptomInput.value) {
      analysisPanel.classList.remove("hidden");
      suggestedSymptomsField.classList.remove("hidden");
      dynamicQuestions.classList.remove("hidden");
    }
  } catch {
    localStorage.removeItem("carematch:lastAssessment");
  }
}

function wireEvents() {
  symptomScreen.addEventListener("click", (event) => {
    const button = event.target.closest("[data-example]");
    if (!button) return;
    symptomInput.value = button.dataset.example;
    symptomInput.dispatchEvent(new Event("input", { bubbles: true }));
    symptomInput.focus();
  });
  byId("privacyLink").addEventListener("click", () => {
    byId("privacyDetails").open = true;
    byId("privacyDetails").querySelector("summary").focus({ preventScroll: true });
  });

  byId("analyzeBtn").addEventListener("click", async () => {
    const button = byId("analyzeBtn");
    if (symptomInput.value.trim().length < 3) {
      byId("symptomError").textContent = "Describe a symptom before continuing, for example, ear pain.";
      symptomInput.setAttribute("aria-invalid", "true");
      symptomInput.focus();
      return;
    }
    if (detectEmergency(symptomInput.value)) {
      // Do not make someone in an emergency wait for the server or answer more questions.
      startGuidedQa();
      showRecommendation();
      return;
    }
    const originalContent = button.innerHTML;
    const intakeControls = [symptomInput, byId("resetBtn"), byId("sampleNeuroBtn"), ...document.querySelectorAll("[data-example]")];
    intakeControls.forEach((control) => { control.disabled = true; });
    button.disabled = true;
    button.textContent = "Preparing questions…";
    byId("intakeStatus").textContent = "Reading your description and preparing follow-up questions…";
    let intake = null;
    try {
      intake = await fetchMedicalIntake(symptomInput.value.trim());
    } catch {
      intake = null;
    } finally {
      button.disabled = false;
      intakeControls.forEach((control) => { control.disabled = false; });
      button.innerHTML = originalContent;
      byId("intakeStatus").textContent = "";
    }
    startGuidedQa(intake);
    if (currentEmergency()) showRecommendation();
    else showScreen("questions");
  });

  byId("backToSymptomsBtn").addEventListener("click", () => {
    showScreen("symptoms");
  });

  symptomInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    byId("analyzeBtn").click();
  });

  symptomInput.addEventListener("input", () => {
    byId("symptomError").textContent = "";
    symptomInput.removeAttribute("aria-invalid");
    updateLiveIntakeSummary();
    if (symptomInput.value.trim().length >= 10 && analysisPanel.classList.contains("hidden")) {
      startGuidedQa();
    }
  });

  categoryReview.addEventListener("change", (event) => {
    state.categoryId = event.target.value;
    state.selectedSymptoms.clear();
    state.selectedQuestions.clear();
    if (state.warningAnswer === "yes") state.selectedQuestions.add(warningSignQuestion.id);
    renderGuidedQuestions();
  });

  symptomOptions.addEventListener("change", (event) => {
    if (event.target.name !== "symptom") return;
    event.target.checked ? state.selectedSymptoms.add(event.target.value) : state.selectedSymptoms.delete(event.target.value);
  });

  dynamicQuestions.addEventListener("change", (event) => {
    if (event.target.name === "warningSigns") {
      state.warningAnswer = event.target.value;
      if (state.warningAnswer === "yes") state.selectedQuestions.add(warningSignQuestion.id);
      else state.selectedQuestions.delete(warningSignQuestion.id);
      byId("warningError").textContent = "";
      return;
    }
    if (event.target.name !== "question") return;
    event.target.checked ? state.selectedQuestions.add(event.target.value) : state.selectedQuestions.delete(event.target.value);
  });

  severity.addEventListener("input", () => {
    severityValue.textContent = severity.value;
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (analysisPanel.classList.contains("hidden")) {
      let intake = null;
      try {
        intake = await fetchMedicalIntake(symptomInput.value.trim());
      } catch {
        intake = null;
      }
      startGuidedQa(intake);
    }
    if (!state.warningAnswer && !currentEmergency()) {
      showScreen("questions");
      byId("warningError").textContent = "Please answer yes or no before we show a recommendation.";
      dynamicQuestions.querySelector('input[name="warningSigns"]')?.focus();
      return;
    }
    showRecommendation();
  });

  sortProviders.addEventListener("change", () => {
    if (state.lastAssessment) renderResults(state.lastAssessment);
  });

  distancePreference.addEventListener("change", () => {
    syncDistanceBar();
    if (state.lastAssessment) renderResults(state.lastAssessment);
  });

  distanceRange.addEventListener("input", setDistancePreferenceFromBar);

  applyAddressBtn.addEventListener("click", applyManualAddress);

  addressInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    applyManualAddress();
  });

  addressInput.addEventListener("change", applyManualAddress);

  byId("useLocationBtn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      setSearchLocation("near me");
      if (state.lastAssessment) renderResults(state.lastAssessment);
      return;
    }

    setSearchLocation("Detecting current location…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(5);
        const lng = position.coords.longitude.toFixed(5);
        setSearchLocation(`Current location: ${lat}, ${lng}`);
        if (state.lastAssessment) renderResults(state.lastAssessment);
      },
      () => {
        setSearchLocation("near me");
        if (state.lastAssessment) renderResults(state.lastAssessment);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 600000 },
    );
  });

  byId("sampleNeuroBtn").addEventListener("click", () => {
    state.medicalIntake = null;
    state.categoryId = "neuro";
    state.selectedSymptoms = new Set(["paralysis", "cramps", "mood"]);
    state.selectedQuestions = new Set(["oneSide"]);
    severity.value = "6";
    severityValue.textContent = "6";
    byId("onset").value = "hours";
    byId("ageGroup").value = "adult";
    byId("budget").value = "balanced";
    distancePreference.value = "nearby";
    syncDistanceBar();
    setSearchLocation("Ameerpet, Hyderabad");
    symptomInput.value = "Sudden slight paralysis, cramps, and mood swings.";
    renderCategories();
    renderGuidedQuestions();
    inferHiddenRoutingDefaults();
    renderResults(assess());
    showScreen("results");
  });

  byId("resetBtn").addEventListener("click", () => {
    localStorage.removeItem("carematch:lastAssessment");
    state.categoryId = "neuro";
    state.selectedSymptoms.clear();
    state.selectedQuestions.clear();
    state.warningAnswer = "";
    state.lastAssessment = null;
    state.medicalIntake = null;
    form.reset();
    byId("symptomError").textContent = "";
    symptomInput.removeAttribute("aria-invalid");
    setSearchLocation("near me");
    severity.value = "4";
    severityValue.textContent = "4";
    distancePreference.value = "nearby";
    syncDistanceBar();
    updateLiveIntakeSummary();
    renderCategories();
    symptomInput.value = "";
    analysisPanel.classList.add("hidden");
    suggestedSymptomsField.classList.add("hidden");
    dynamicQuestions.classList.add("hidden");
    results.classList.add("hidden");
    emptyState.classList.remove("hidden");
    showScreen("symptoms");
  });

  byId("editSymptomsBtn").addEventListener("click", () => showScreen("symptoms"));
  byId("printBtn").addEventListener("click", () => window.print());
}

restoreSnapshot();
localStorage.removeItem("carematch:mapsApiKey");
mapsApiKey.value = window.CAREMATCH_CONFIG?.mapsApiKey || "";
syncDistanceBar();
updateLiveIntakeSummary();
renderCategories();
if (symptomInput.value) renderGuidedQuestions();
wireEvents();

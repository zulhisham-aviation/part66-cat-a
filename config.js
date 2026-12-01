// ============================================================
//  CONFIGURATION — this is the only file you normally edit
// ============================================================
window.APP_CONFIG = {
  // Paste the Web App URL you get after deploying apps-script/Code.gs
  // It looks like: https://script.google.com/macros/s/AKfy.../exec
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbw8-5yUXyO0FHjupWDHb_NCnleJlGJeS__ucCy1Ji9SnombQdceluje9zOMSlrl1PgU/exec",

  ORG_NAME: "ADTEC JTM Kampus Shah Alam",
  FORM_TITLE: "CAAM Part 66 Module Examination Registration",
  FORM_SUB: "Category A · Part-Time",
  FORM_REF: "AMT-CE-04-03 · Rev 4 · 01.03.2026",
  CONTACT_EMAIL: "zulhisham@jtm.gov.my",
  CONTACT_PHONE: "012-529 0334",

  MAX_FILE_MB: 4   // per uploaded document; keep at 4 or below
};

// Section A — categories offered
window.CATEGORIES = {
  "A1": "Category A1 — Aeroplanes Turbine",
  "A2": "Category A2 — Aeroplanes Piston",
  "A3": "Category A3 — Helicopters Turbine"
};

// SPM subjects in Section C
window.SPM_SUBJECTS = [
  ["bm", "Bahasa Malaysia"], ["english", "English"],
  ["math", "Mathematics"], ["addmath", "Add. Mathematics"],
  ["science", "Physics / Science / Chemistry"], ["history", "History"],
  ["islamic", "Islamic Studies / Moral"], ["technical", "Any technical subject"]
];
window.SPM_GRADES = ["", "A+", "A", "A-", "B+", "B", "C+", "C", "D", "E", "G", "TH"];
window.SPM_CREDIT = ["A+", "A", "A-", "B+", "B", "C+", "C"];

// Section F — used in the staff dashboard
window.STATUSES = ["New", "Under Review", "Incomplete Documents", "Interview",
                   "Approved", "Not Approved", "KIV", "Withdrawn"];

window.MALAYSIAN_STATES = ["Johor","Kedah","Kelantan","Melaka","Negeri Sembilan","Pahang",
  "Perak","Perlis","Pulau Pinang","Sabah","Sarawak","Selangor","Terengganu",
  "W.P. Kuala Lumpur","W.P. Labuan","W.P. Putrajaya","Outside Malaysia"];

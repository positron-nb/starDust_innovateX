// StarDust - InnovateX Round 1 deck generator (pptxgenjs).
// Run: node build_deck.js  -> ../StarDust_InnovateX_Round1_Deck.pptx
const pptxgen = require("pptxgenjs");
const NOTES = require("./notes.js");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.title = "StarDust - InnovateX 2026-27 Round 1";
pres.author = "Team [TEAM NAME]";
pres.theme = { headFontFace: "Calibri", bodyFontFace: "Calibri" };

// Palette: navy text, teal = water/measurement, orange = risk/decision, slate = neutral
const NAVY = "0B2545", TEAL = "0E7C86", TEAL_L = "DDF1F2", WATER = "8FD3DA", WATER_D = "4FB3BF";
const ORANGE = "D9661F", ORANGE_L = "FBE9DC", SLATE = "5B6B7F", LINE = "C9D3DE", BG_ALT = "F3F6F9";
const GREEN = "2E8B57", GREEN_L = "E2F2E8", RED = "B23A3A", RED_L = "F6E1E1", PURPLE = "5B4B8A", PURPLE_L = "ECE8F5";
const W = 13.333;

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: "FFFFFF" },
  objects: [
    { text: { text: "StarDust  |  InnovateX 2026-27  |  Theme 3: Coastal Plastic Pollution", options: { x: 0.5, y: 7.08, w: 8, h: 0.3, fontSize: 10, color: SLATE, margin: 0 } } },
  ],
  slideNumber: { x: 12.33, y: 7.08, w: 0.5, h: 0.3, fontSize: 10, color: SLATE, align: "right" },
});

// ---------- helpers ----------
const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontFace: "Calibri", color: NAVY, margin: 0, valign: "top" }, o));
const R = (s, o) => s.addShape(pres.shapes.RECTANGLE, Object.assign({ line: { color: LINE, width: 0 } }, o));
const RR = (s, o) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, Object.assign({ rectRadius: 0.08 }, o));
const LN = (s, x, y, w, h, color, opts = {}) => s.addShape(pres.shapes.LINE, { x, y, w, h, flipH: opts.flipH, flipV: opts.flipV, line: { color, width: opts.width || 1.5, dashType: opts.dash || "solid", endArrowType: opts.arrow ? "triangle" : undefined, beginArrowType: opts.begin ? "triangle" : undefined } });
const title = (s, kicker, headline) => {
  T(s, kicker.toUpperCase(), { x: 0.5, y: 0.32, w: 12.3, h: 0.3, fontSize: 12, bold: true, color: TEAL, charSpacing: 2 });
  T(s, headline, { x: 0.5, y: 0.6, w: 12.3, h: 0.75, fontSize: 28, bold: true, color: NAVY, valign: "middle" });
};
// shape carrying text (pptxgenjs ignores text on addShape)
const ST = (s, shape, text, o) => s.addText(text, Object.assign({ shape, fontFace: "Calibri", margin: 2 }, o));
// pill / tag
const tag = (s, x, y, w, text, fill, color, fs = 11) => ST(s, pres.shapes.ROUNDED_RECTANGLE, text, { x, y, w, h: 0.3, fill: { color: fill }, line: { color: fill }, rectRadius: 0.15, fontSize: fs, bold: true, color, align: "center", valign: "middle", margin: 0 });
// box with heading + body
const box = (s, x, y, w, h, head, body, opt = {}) => {
  RR(s, { x, y, w, h, fill: { color: opt.fill || "FFFFFF" }, line: { color: opt.line || LINE, width: 1 } });
  T(s, head, { x: x + 0.15, y: y + 0.1, w: w - 0.3, h: 0.32, fontSize: opt.hs || 14, bold: true, color: opt.hc || NAVY });
  if (body) T(s, body, { x: x + 0.15, y: y + 0.44, w: w - 0.3, h: h - 0.5, fontSize: opt.bs || 12, color: opt.bc || "2B3A4F", paraSpaceAfter: 3 });
};

// Side-elevation drawing of the barrier + StarDust instrumentation. (x0,y0) top-left, scale ~ width 6.2
function barrierScene(s, x0, y0, sc = 1, labels = true) {
  const X = (v) => x0 + v * sc, Y = (v) => y0 + v * sc;
  // channel bed
  R(s, { x: X(0), y: Y(3.05), w: 6.4 * sc, h: 0.25 * sc, fill: { color: "B9A88F" }, line: { color: "B9A88F" } });
  // upstream water (higher) and downstream water (lower)
  R(s, { x: X(0), y: Y(1.55), w: 3.2 * sc, h: 1.5 * sc, fill: { color: WATER }, line: { color: WATER } });
  R(s, { x: X(3.2), y: Y(1.85), w: 3.2 * sc, h: 1.2 * sc, fill: { color: WATER }, line: { color: WATER } });
  // floating debris upstream
  const deb = [[2.15, 1.42, "D9661F"], [2.45, 1.45, "F2B134"], [2.7, 1.40, "6C8EBF"], [2.9, 1.45, "D9661F"], [2.55, 1.6, "F2B134"], [2.95, 1.62, "6C8EBF"], [1.8, 1.47, "6C8EBF"]];
  deb.forEach(([dx, dy, c]) => s.addShape(pres.shapes.OVAL, { x: X(dx), y: Y(dy), w: 0.2 * sc, h: 0.12 * sc, fill: { color: c }, line: { color: c } }));
  // boom float + skirt
  RR(s, { x: X(3.08), y: Y(1.42), w: 0.24 * sc, h: 0.3 * sc, fill: { color: "F2B134" }, line: { color: "B07A10", width: 1 }, rectRadius: 0.05 });
  R(s, { x: X(3.16), y: Y(1.72), w: 0.08 * sc, h: 0.55 * sc, fill: { color: "7A8A9C" }, line: { color: "7A8A9C" } });
  // flow arrow
  LN(s, X(3.55), Y(2.8), 0.9 * sc, 0, "1D6F7A", { arrow: true, width: 2 });
  // posts and sensors
  [[0.75, "A"], [4.9, "B"]].forEach(([px, lab]) => {
    R(s, { x: X(px - 0.05), y: Y(0.15), w: 0.1 * sc, h: 2.95 * sc, fill: { color: "8C99A8" }, line: { color: "8C99A8" } });
    R(s, { x: X(px - 0.05), y: Y(0.35), w: 0.55 * sc, h: 0.07 * sc, fill: { color: "8C99A8" }, line: { color: "8C99A8" } });
    RR(s, { x: X(px + 0.22), y: Y(0.42), w: 0.32 * sc, h: 0.2 * sc, fill: { color: TEAL }, line: { color: TEAL }, rectRadius: 0.03 });
    LN(s, X(px + 0.38), Y(0.64), 0, ((lab === "A" ? 1.55 : 1.85) - 0.66) * sc, TEAL, { dash: "dash", width: 1.25 });
  });
  // mooring line to anchor with load cell
  // mooring runs upstream to a bed anchor: it resists the flow pushing on the boom
  LN(s, X(1.75), Y(1.6), 1.33 * sc, 1.38 * sc, "3B4A5C", { width: 1.75, flipH: true });
  s.addShape(pres.shapes.TRAPEZOID, { x: X(1.58), y: Y(2.9), w: 0.35 * sc, h: 0.17 * sc, fill: { color: "3B4A5C" }, line: { color: "3B4A5C" } });
  RR(s, { x: X(2.22), y: Y(2.17), w: 0.36 * sc, h: 0.22 * sc, fill: { color: ORANGE }, line: { color: "FFFFFF", width: 1 }, rectRadius: 0.03, rotate: -46 });
  if (labels) {
    const fs = Math.max(10, Math.round(11 * sc));
    T(s, "Sensor A (upstream)", { x: X(0.15), y: Y(-0.12), w: 2.4 * sc, h: 0.25, fontSize: fs, bold: true, color: TEAL });
    T(s, "Sensor B (downstream)", { x: X(3.85), y: Y(-0.12), w: 2.6 * sc, h: 0.25, fontSize: fs, bold: true, color: TEAL });
    T(s, "Existing floating boom", { x: X(3.4), y: Y(1.5), w: 1.4 * sc, h: 0.45, h: 0.3, fontSize: fs, bold: true, color: "8A5A00" });
    T(s, "Load cell on one mooring line", { x: X(2.75), y: Y(2.25), w: 2.2 * sc, h: 0.5, fontSize: fs, bold: true, color: "A0430C" });
    T(s, "Trapped floating plastic", { x: X(1.35), y: Y(1.05), w: 1.9 * sc, h: 0.3, fontSize: fs, color: NAVY, italic: true });
    T(s, "Flow", { x: X(4.55), y: Y(2.68), w: 0.8, h: 0.25, fontSize: fs, bold: true, color: "1D6F7A" });
  }
}

// =============== SLIDE 1 - HOOK ===============
{
  const s = pres.addSlide();
  s.background = { color: "FFFFFF" };
  R(s, { x: 7.0, y: 0, w: 6.333, h: 7.5, fill: { color: "EEF6F7" }, line: { color: "EEF6F7" } });
  T(s, "INNOVATEX 2026-27  |  THEME 3: RISING PLASTIC POLLUTION IN COASTAL CITIES", { x: 0.6, y: 0.5, w: 6.3, h: 0.3, fontSize: 11, bold: true, color: TEAL, charSpacing: 1 });
  T(s, "StarDust", { x: 0.6, y: 0.95, w: 6.2, h: 1.0, fontSize: 60, bold: true, color: NAVY });
  T(s, "Mumbai's trash booms catch plastic.\nBetween visits, no one sees one choking.", { x: 0.6, y: 2.05, w: 6.3, h: 1.1, fontSize: 22, bold: true, color: ORANGE });
  T(s, [
    { text: "StarDust is a proposed sensing retrofit for existing drainage trash barriers. ", options: { bold: true } },
    { text: "It reads the water-level difference across the barrier and the pull on one mooring line, checks its own data, and tells the maintenance crew when an inspection is worth the trip." },
  ], { x: 0.6, y: 3.3, w: 6.1, h: 1.3, fontSize: 15, color: "2B3A4F" });
  // team block
  RR(s, { x: 0.6, y: 4.85, w: 6.1, h: 1.95, fill: { color: BG_ALT }, line: { color: LINE, width: 1 } });
  T(s, "TEAM", { x: 0.8, y: 4.97, w: 2, h: 0.25, fontSize: 11, bold: true, color: SLATE, charSpacing: 2 });
  T(s, [
    { text: "Team: [TEAM NAME]     Team ID: [TEAM ID]", options: { bold: true, breakLine: true } },
    { text: "[Member 1 - Lead]  [email]  [phone]", options: { breakLine: true } },
    { text: "[Member 2]  [email]  [phone]", options: { breakLine: true } },
    { text: "[Member 3]  [email]  [phone]", options: { breakLine: true } },
    { text: "[Member 4]  [email]  [phone]   |   [Institution]" },
  ], { x: 0.8, y: 5.25, w: 5.8, h: 1.5, fontSize: 13, color: NAVY, paraSpaceAfter: 2 });
  // scene
  barrierScene(s, 7.35, 1.55, 0.9);
  T(s, "Side view across an urban nullah", { x: 7.35, y: 0.55, w: 5.6, h: 0.35, fontSize: 16, bold: true, color: NAVY });
  T(s, "Conceptual illustration - not an installed system", { x: 7.35, y: 0.9, w: 5.6, h: 0.3, fontSize: 11, italic: true, color: SLATE });
  // three signal chips
  const chips = [["Δh", "water-level difference", TEAL], ["T", "mooring-line tension", ORANGE], ["✓", "data validity", PURPLE]];
  chips.forEach(([sym, lab, c], i) => {
    const x = 7.35 + i * 1.92;
    RR(s, { x, y: 5.15, w: 1.8, h: 1.1, fill: { color: "FFFFFF" }, line: { color: c, width: 1.25 } });
    T(s, sym, { x, y: 5.22, w: 1.8, h: 0.5, fontSize: 24, bold: true, color: c, align: "center" });
    T(s, lab, { x: x + 0.05, y: 5.75, w: 1.7, h: 0.45, fontSize: 12, color: NAVY, align: "center" });
  });
  T(s, "Monitoring only: the existing boom intercepts; people clear it.", { x: 7.35, y: 6.45, w: 5.7, h: 0.3, fontSize: 12, italic: true, color: SLATE });
  s.addNotes(NOTES[1]);
}

// =============== SLIDE 2 - PROBLEM ===============
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "The problem, the user, the local context", "Mumbai already pays for booms. Timing the clearing is the weak link");
  // stats row
  const stats = [
    ["~5,000 t", "plastic per year estimated to flow from Mumbai's waterways and nullahs to the Arabian Sea", "Survey estimate quoted in the InnovateX brief"],
    ["8 sites", "trash-boom locations reported in BMC's system commissioned July 2022 (Mithi, Oshiwara, Poisar, Dahisar, Vakola, nullahs)", "Hindustan Times / Citizen Matters, Oct 2022"],
    ["₹14.5 cr", "two-year operation and maintenance contract for booms on six rivers and nullahs, approved July 2026", "Free Press Journal, 30 Jul 2026"],
  ];
  stats.forEach(([n, l, src], i) => {
    const x = 0.5 + i * 4.15;
    RR(s, { x, y: 1.55, w: 3.95, h: 1.75, fill: { color: i === 2 ? ORANGE_L : TEAL_L }, line: { color: i === 2 ? ORANGE_L : TEAL_L } });
    T(s, n, { x: x + 0.2, y: 1.62, w: 3.6, h: 0.65, fontSize: 32, bold: true, color: i === 2 ? ORANGE : TEAL });
    T(s, l, { x: x + 0.2, y: 2.27, w: 3.6, h: 0.7, fontSize: 12, color: NAVY });
    T(s, src, { x: x + 0.2, y: 2.98, w: 3.6, h: 0.25, fontSize: 10, italic: true, color: SLATE });
  });
  // pathway
  T(s, "Specific source: floating packaging plastic (bottles, wrappers, film) carried by stormwater nullahs", { x: 0.5, y: 3.5, w: 12.3, h: 0.35, fontSize: 15, bold: true, color: NAVY });
  const steps = [["Households, streets", "unsegregated litter"], ["Stormwater nullah", "monsoon runoff"], ["Trash boom", "intercepts floating waste"], ["Creek, mangroves", "e.g. Malad Creek"], ["Arabian Sea", "marine debris"]];
  steps.forEach(([a, b], i) => {
    const x = 0.5 + i * 2.5, hot = i === 2;
    RR(s, { x, y: 3.95, w: 2.15, h: 0.9, fill: { color: hot ? NAVY : "FFFFFF" }, line: { color: hot ? NAVY : LINE, width: 1 } });
    T(s, a, { x: x + 0.1, y: 4.02, w: 1.95, h: 0.35, fontSize: 13, bold: true, color: hot ? "FFFFFF" : NAVY, align: "center" });
    T(s, b, { x: x + 0.1, y: 4.38, w: 1.95, h: 0.4, fontSize: 11, color: hot ? "CFE3F0" : SLATE, align: "center" });
    if (i < 4) LN(s, x + 2.18, 4.4, 0.29, 0, SLATE, { arrow: true });
  });
  // what goes wrong at the boom
  RR(s, { x: 0.5, y: 5.1, w: 7.6, h: 1.8, fill: { color: "FFFFFF" }, line: { color: ORANGE, width: 1.25 } });
  T(s, "What goes wrong at the boom", { x: 0.7, y: 5.18, w: 7, h: 0.32, fontSize: 14, bold: true, color: ORANGE });
  T(s, [
    { text: "Accumulated debris can restrict flow and load the boom and its moorings", options: { bullet: true, breakLine: true } },
    { text: "Overloaded booms can be overtopped, bypassed or damaged, releasing what they held", options: { bullet: true, breakLine: true } },
    { text: "Clearing is periodic; we found no public record of condition monitoring between visits", options: { bullet: true, breakLine: true } },
    { text: "A visual check cannot quantify mooring load or prioritise many sites", options: { bullet: true } },
  ], { x: 0.7, y: 5.52, w: 7.3, h: 1.35, fontSize: 13, color: NAVY, paraSpaceAfter: 2 });
  // users
  RR(s, { x: 8.35, y: 5.1, w: 4.48, h: 1.8, fill: { color: BG_ALT }, line: { color: BG_ALT } });
  T(s, "Who feels it", { x: 8.55, y: 5.18, w: 4, h: 0.32, fontSize: 14, bold: true, color: NAVY });
  T(s, [
    { text: "Drainage engineer: ", options: { bold: true } }, { text: "decides where crews go", options: { breakLine: true } },
    { text: "Clearance crew / contractor: ", options: { bold: true } }, { text: "limited visits", options: { breakLine: true } },
    { text: "Creek-side residents, mangroves: ", options: { bold: true } }, { text: "receive what escapes" },
  ], { x: 8.55, y: 5.52, w: 4.15, h: 1.3, fontSize: 13, color: NAVY, paraSpaceAfter: 4 });
  s.addNotes(NOTES[2]);
}

// =============== SLIDE 3 - EXISTING SOLUTIONS ===============
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Existing solutions and the actual gap", "Every sensor we use already exists. What is untested is the decision");
  const cols = ["Approach", "Already used?", "Sees flow restriction", "Senses mooring load", "Tells debris from flow change", "Flags own bad data", "Main limitation"];
  const cw = [2.55, 2.0, 1.1, 1.1, 1.3, 1.1, 3.15];
  const rows = [
    ["Scheduled / visual inspection", "Yes - standard", "◐", "○", "◐", "n/a", "Nothing recorded between visits"],
    ["Single upstream level", "Yes - UK trash screens", "◐", "○", "○", "◐", "High water can be flood flow or tide, not debris"],
    ["Differential level across screen", "Yes - AMETEK, Aquasition", "●", "○", "◐", "◐", "Built for fixed screens; head across a boom may be small"],
    ["Camera monitoring", "Yes - Aquasition", "◐", "○", "◐", "◐", "Needs light, clean lens, a viewer"],
    ["Mooring-line tension", "Yes - ports; boom studies", "○", "●", "○", "◐", "Load also rises with plain flow"],
    ["StarDust: Δh + T + validity", "Proposed - to be tested", "●", "●", "?", "●", "Must beat the simpler rows above"],
  ];
  const sym = (v) => {
    const m = { "●": [GREEN, "●"], "◐": ["C08A1E", "◐"], "○": ["A0AAB6", "○"], "?": [ORANGE, "?"], "n/a": [SLATE, "n/a"] };
    return m[v] || null;
  };
  const tbl = [cols.map((c) => ({ text: c, options: { bold: true, color: "FFFFFF", fill: { color: NAVY }, fontSize: 12, align: "center", valign: "middle" } }))];
  rows.forEach((r, ri) => {
    const last = ri === rows.length - 1;
    tbl.push(r.map((v, ci) => {
      const sm = ci >= 2 && ci <= 5 ? sym(v) : null;
      const o = { fontSize: sm ? 18 : 12, valign: "middle", color: sm ? sm[0] : NAVY, align: sm ? "center" : "left", fill: { color: last ? TEAL_L : ri % 2 ? "FFFFFF" : BG_ALT }, bold: last || ci === 0 };
      if (sm && v === "n/a") o.fontSize = 11;
      if (ci === 1) o.color = last ? ORANGE : SLATE;
      return { text: v, options: o };
    }));
  });
  s.addTable(tbl, { x: 0.5, y: 1.5, w: 12.3, colW: cw, rowH: [0.55, 0.48, 0.48, 0.48, 0.48, 0.48, 0.5], border: { type: "solid", color: "FFFFFF", pt: 1.5 }, fontFace: "Calibri", margin: [0.03, 0.08, 0.03, 0.08] });
  T(s, "●  shown / designed for      ◐  partly or indirectly      ○  not measured      ?  our test question.   Ratings are our reading of published descriptions, not lab comparisons.", { x: 0.5, y: 5.03, w: 12.3, h: 0.3, fontSize: 11, color: SLATE });
  // contribution
  RR(s, { x: 0.5, y: 5.4, w: 8.2, h: 1.5, fill: { color: NAVY }, line: { color: NAVY } });
  T(s, "OUR CONTRIBUTION", { x: 0.75, y: 5.5, w: 6, h: 0.28, fontSize: 11, bold: true, color: WATER, charSpacing: 2 });
  T(s, "Site-calibrated decision support that combines a hydraulic and a mechanical signal, keeps uncertainty and sensor faults visible, and is tested head-to-head against level-only and tension-only monitoring.", { x: 0.75, y: 5.8, w: 7.75, h: 1.05, fontSize: 15, color: "FFFFFF", bold: true });
  RR(s, { x: 8.95, y: 5.4, w: 3.88, h: 1.5, fill: { color: ORANGE_L }, line: { color: ORANGE_L } });
  T(s, "We do NOT claim", { x: 9.15, y: 5.48, w: 3.5, h: 0.3, fontSize: 13, bold: true, color: ORANGE });
  T(s, [
    { text: "that combining sensors is new", options: { bullet: true, breakLine: true } },
    { text: "that it beats simpler methods - yet", options: { bullet: true, breakLine: true } },
    { text: "any field result or partnership", options: { bullet: true } },
  ], { x: 9.15, y: 5.8, w: 3.55, h: 1.05, fontSize: 13, color: NAVY, paraSpaceAfter: 3 });
  s.addNotes(NOTES[3]);
}

// =============== SLIDE 4 - ARCHITECTURE ===============
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "StarDust architecture and working", "Two hydraulic readings, one mechanical reading, one checked decision");
  // left: physical scene
  RR(s, { x: 0.5, y: 1.5, w: 4.75, h: 2.95, fill: { color: "F5FAFB" }, line: { color: LINE, width: 1 } });
  barrierScene(s, 0.62, 1.95, 0.7);
  T(s, "Physical arrangement (concept)", { x: 0.65, y: 1.55, w: 4.4, h: 0.3, fontSize: 12, bold: true, color: SLATE });
  // equations
  RR(s, { x: 0.5, y: 4.65, w: 4.75, h: 2.25, fill: { color: TEAL_L }, line: { color: TEAL_L } });
  T(s, "Same surveyed datum for both probes", { x: 0.7, y: 4.8, w: 4.4, h: 0.3, fontSize: 13, bold: true, color: TEAL });
  T(s, [
    { text: "water elevation  h = z_sensor − d_measured", options: { breakLine: true } },
    { text: "Δh = h_upstream − h_downstream", options: { breakLine: true, bold: true } },
    { text: "T [N] = k × (raw − zero offset)", options: {} },
  ], { x: 0.7, y: 5.2, w: 4.4, h: 1.1, fontSize: 16, color: NAVY, fontFace: "Cambria", paraSpaceAfter: 2 });
  T(s, "Raw distances cannot be subtracted if probe heights differ.", { x: 0.7, y: 6.5, w: 4.4, h: 0.3, fontSize: 11, italic: true, color: SLATE });

  // right: block diagram
  const bx = 5.55;
  const sensor = (y, head, sub, c, cl) => { RR(s, { x: bx, y, w: 2.25, h: 0.82, fill: { color: cl }, line: { color: c, width: 1.25 } }); T(s, head, { x: bx + 0.1, y: y + 0.07, w: 2.05, h: 0.32, fontSize: 13, bold: true, color: NAVY }); T(s, sub, { x: bx + 0.1, y: y + 0.4, w: 2.05, h: 0.38, fontSize: 11, color: SLATE }); };
  sensor(1.55, "Upstream level", "ultrasonic probe A", TEAL, TEAL_L);
  sensor(2.55, "Downstream level", "ultrasonic probe B", TEAL, TEAL_L);
  sensor(3.55, "Mooring load cell", "→ HX711 (DOUT/SCK)", ORANGE, ORANGE_L);
  // ESP32 block
  RR(s, { x: 8.2, y: 1.55, w: 2.35, h: 2.82, fill: { color: NAVY }, line: { color: NAVY } });
  T(s, "ESP32", { x: 8.3, y: 1.65, w: 2.15, h: 0.38, fontSize: 18, bold: true, color: "FFFFFF", align: "center" });
  T(s, [
    { text: "timestamp + sequence", options: { bullet: true, breakLine: true } },
    { text: "apply calibration", options: { bullet: true, breakLine: true } },
    { text: "validity checks", options: { bullet: true, breakLine: true } },
    { text: "compare to clean baseline", options: { bullet: true, breakLine: true } },
    { text: "rule-based state", options: { bullet: true } },
  ], { x: 8.33, y: 2.08, w: 2.15, h: 2.2, fontSize: 12, color: "FFFFFF", paraSpaceAfter: 3 });
  [1.96, 2.96, 3.96].forEach((y) => LN(s, 7.83, y, 0.34, 0, SLATE, { arrow: true }));
  // outputs
  const out = [["State", "NORMAL / WATCH / INSPECT / UNCERTAIN / FAULT"], ["Local log", "microSD or laptop: raw + validity + rule version"], ["Alert", "LED / buzzer; remote link optional"]];
  out.forEach(([h, b], i) => { const y = 1.55 + i * 0.97; RR(s, { x: 10.9, y, w: 1.93, h: 0.85, fill: { color: "FFFFFF" }, line: { color: NAVY, width: 1 } }); T(s, h, { x: 10.98, y: y + 0.05, w: 1.8, h: 0.28, fontSize: 13, bold: true }); T(s, b, { x: 10.98, y: y + 0.32, w: 1.8, h: 0.5, fontSize: 10, color: SLATE }); LN(s, 10.58, y + 0.42, 0.3, 0, SLATE, { arrow: true }); });
  // human loop
  RR(s, { x: 5.55, y: 4.65, w: 7.28, h: 0.95, fill: { color: GREEN_L }, line: { color: GREEN, width: 1 } });
  T(s, "Human operator", { x: 5.7, y: 4.72, w: 3, h: 0.3, fontSize: 13, bold: true, color: GREEN });
  T(s, "Engineer reviews reason + evidence  →  crew inspects  →  clears if needed  →  readings recover  →  closure logged", { x: 5.7, y: 5.05, w: 7.0, h: 0.5, fontSize: 13, color: NAVY });
  LN(s, 11.86, 4.4, 0, 0.23, GREEN, { arrow: true });
  // footer strip: boundaries
  RR(s, { x: 5.55, y: 5.8, w: 7.28, h: 1.1, fill: { color: BG_ALT }, line: { color: BG_ALT } });
  T(s, [
    { text: "Bench build: ", options: { bold: true } }, { text: "JSN-SR04T-class probes (echo level-shifted to 3.3 V, fired one after another), bar load cell + HX711, common ground, USB bench supply.", options: { breakLine: true } },
    { text: "Not included: ", options: { bold: true, color: ORANGE } }, { text: "no automatic clearing, barrier release, camera AI or plastic weighing." },
  ], { x: 5.7, y: 5.88, w: 7.0, h: 0.95, fontSize: 12, color: NAVY, paraSpaceAfter: 3 });
  s.addNotes(NOTES[4]);
}

// =============== SLIDE 5 - DECISION LOGIC ===============
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Decision logic and reliability", "A rise is evidence, not proof. The logic says how sure it is");
  // flowchart (left ~7.6in)
  const node = (x, y, w, h, text, fill, color = NAVY, fs = 12, bold = true) => ST(s, pres.shapes.ROUNDED_RECTANGLE, text, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill === "FFFFFF" ? LINE : fill, width: 1 }, fontSize: fs, bold, color, align: "center", valign: "middle" });
  node(0.5, 1.55, 2.5, 0.6, "Read A, B, load\n+ timestamp", BG_ALT);
  LN(s, 3.02, 1.85, 0.4, 0, SLATE, { arrow: true });
  ST(s, pres.shapes.DIAMOND, "Each channel\nvalid?", { x: 3.45, y: 1.43, w: 1.9, h: 0.85, fill: { color: PURPLE_L }, line: { color: PURPLE, width: 1 }, fontSize: 12, bold: true, color: PURPLE, align: "center", valign: "middle", fontFace: "Calibri" });
  LN(s, 5.37, 1.85, 0.4, 0, SLATE, { arrow: true });
  T(s, "no", { x: 5.4, y: 1.55, w: 0.4, h: 0.25, fontSize: 11, bold: true, color: RED });
  node(5.8, 1.55, 2.1, 0.6, "FAULT\nlog reason", RED_L, RED);
  LN(s, 4.4, 2.3, 0, 0.35, SLATE, { arrow: true });
  T(s, "yes", { x: 4.48, y: 2.32, w: 0.4, h: 0.25, fontSize: 11, bold: true, color: GREEN });
  ST(s, pres.shapes.DIAMOND, "Inside tested\nflow / tide range?", { x: 3.3, y: 2.68, w: 2.2, h: 0.95, fill: { color: PURPLE_L }, line: { color: PURPLE, width: 1 }, fontSize: 11, bold: true, color: PURPLE, align: "center", valign: "middle", fontFace: "Calibri" });
  LN(s, 5.52, 3.15, 0.26, 0, SLATE, { arrow: true });
  T(s, "no", { x: 5.48, y: 2.85, w: 0.4, h: 0.25, fontSize: 11, bold: true, color: ORANGE });
  node(5.8, 2.85, 2.1, 0.6, "UNCERTAIN\nask operator", ORANGE_L, ORANGE);
  LN(s, 4.4, 3.65, 0, 0.32, SLATE, { arrow: true });
  node(3.0, 4.0, 2.8, 0.6, "Filter, compare to clean-\nbarrier baseline, persistence", "FFFFFF");
  LN(s, 4.4, 4.62, 0, 0.3, SLATE, { arrow: true });
  // states row
  const st = [["NORMAL", "both near baseline", GREEN_L, GREEN], ["WATCH", "one signal changed", "FFF4D6", "A06A00"], ["INSPECTION REQUEST", "both valid, sustained change", ORANGE, "FFFFFF"]];
  st.forEach(([a, b, f, c], i) => { const x = 0.5 + i * 2.5; RR(s, { x, y: 4.95, w: 2.35, h: 0.85, fill: { color: f }, line: { color: f } }); T(s, a, { x: x + 0.05, y: 5.0, w: 2.25, h: 0.35, fontSize: 13, bold: true, color: c, align: "center" }); T(s, b, { x: x + 0.05, y: 5.36, w: 2.25, h: 0.35, fontSize: 11, color: c === "FFFFFF" ? "FFFFFF" : NAVY, align: "center" }); });
  // independent hazard path
  RR(s, { x: 0.5, y: 2.5, w: 2.5, h: 1.3, fill: { color: "FFFFFF" }, line: { color: RED, width: 1.25, dashType: "dash" } });
  T(s, "Independent limits", { x: 0.6, y: 2.55, w: 2.3, h: 0.3, fontSize: 12, bold: true, color: RED });
  T(s, "A valid high-water or high-load reading warns on its own, even if the other channel is faulty.", { x: 0.6, y: 2.85, w: 2.3, h: 0.9, fontSize: 11, color: NAVY });
  LN(s, 1.75, 2.17, 0, 0.31, RED, { arrow: true });
  T(s, "Every state is logged with its reason, raw data, rule and calibration version.", { x: 0.5, y: 5.95, w: 7.4, h: 0.3, fontSize: 12, italic: true, color: SLATE });
  T(s, "Thresholds and persistence windows are set by calibration - none are validated yet.", { x: 0.5, y: 6.3, w: 7.4, h: 0.3, fontSize: 12, bold: true, color: ORANGE });

  // right: confounder example
  RR(s, { x: 8.25, y: 1.5, w: 4.58, h: 3.55, fill: { color: BG_ALT }, line: { color: BG_ALT } });
  T(s, "Why one signal can fool you", { x: 8.45, y: 1.6, w: 4.2, h: 0.32, fontSize: 15, bold: true, color: NAVY });
  const cases = [["Debris builds up", "↑", "↑", "INSPECT"], ["Higher flow, clean boom", "~", "↑", "WATCH"], ["Tide / backwater downstream", "↓", "~", "UNCERTAIN"], ["Probe B splashed / offline", "?", "↑", "FAULT + load limit live"]];
  const ct = [[{ text: "Situation (illustrative)", options: { bold: true, color: "FFFFFF", fill: { color: NAVY } } }, { text: "Δh", options: { bold: true, color: "FFFFFF", fill: { color: TEAL }, align: "center" } }, { text: "T", options: { bold: true, color: "FFFFFF", fill: { color: ORANGE }, align: "center" } }, { text: "Output", options: { bold: true, color: "FFFFFF", fill: { color: NAVY } } }]];
  cases.forEach((c) => ct.push(c.map((v, i) => ({ text: v, options: { fill: { color: "FFFFFF" }, align: i === 1 || i === 2 ? "center" : "left", bold: i === 3, fontSize: i === 1 || i === 2 ? 15 : 11 } }))));
  s.addTable(ct, { x: 8.45, y: 2.0, w: 4.2, colW: [1.75, 0.45, 0.45, 1.55], rowH: 0.48, fontSize: 11, fontFace: "Calibri", color: NAVY, border: { type: "solid", color: LINE, pt: 0.75 }, valign: "middle", margin: [0.02, 0.06, 0.02, 0.06] });
  T(s, "↑ rise  ↓ fall  ~ near baseline  ? invalid. Expected directions - to be tested on the rig.", { x: 8.45, y: 4.48, w: 4.2, h: 0.5, fontSize: 10, color: SLATE });
  RR(s, { x: 8.25, y: 5.2, w: 4.58, h: 1.7, fill: { color: NAVY }, line: { color: NAVY } });
  T(s, "System boundary", { x: 8.45, y: 5.28, w: 4.2, h: 0.3, fontSize: 13, bold: true, color: WATER });
  T(s, "StarDust requests an inspection. It does not diagnose a blockage, clear waste, or guarantee that flooding is prevented. A person always confirms.", { x: 8.45, y: 5.6, w: 4.2, h: 1.2, fontSize: 13, color: "FFFFFF" });
  s.addNotes(NOTES[5]);
}

// =============== SLIDE 6 - VALIDATION, FEASIBILITY, COST ===============
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Validation, feasibility and cost", "A ₹9,950 tabletop rig that can prove us wrong");
  // test sequence
  T(s, "Planned challenge sequence on a recirculating channel (not yet run)", { x: 0.5, y: 1.5, w: 8, h: 0.3, fontSize: 14, bold: true, color: NAVY });
  const seq = [["A", "Clean flow", "baseline", TEAL], ["B", "Add debris", "same flow", ORANGE], ["C", "Change flow", "clean boom", PURPLE], ["D", "Backwater", "raise outlet weir", PURPLE], ["E", "Fault + recovery", "unplug probe, clear debris", RED]];
  seq.forEach(([l, a, b, c], i) => {
    const x = 0.5 + i * 1.6;
    ST(s, pres.shapes.OVAL, l, { x: x + 0.5, y: 1.9, w: 0.5, h: 0.5, fill: { color: c }, line: { color: c }, fontSize: 15, bold: true, color: "FFFFFF", align: "center", valign: "middle" });
    T(s, a, { x, y: 2.45, w: 1.5, h: 0.28, fontSize: 12, bold: true, align: "center" });
    T(s, b, { x, y: 2.72, w: 1.5, h: 0.45, fontSize: 11, color: SLATE, align: "center" });
    if (i < 4) LN(s, x + 1.05, 2.15, 1.05, 0, LINE, { width: 1.5 });
  });
  // three methods x metrics
  RR(s, { x: 0.5, y: 3.3, w: 7.85, h: 2.2, fill: { color: BG_ALT }, line: { color: BG_ALT } });
  T(s, "Same held-out runs, three frozen rule sets", { x: 0.7, y: 3.38, w: 7.4, h: 0.3, fontSize: 14, bold: true });
  [["Level-only", TEAL], ["Tension-only", ORANGE], ["Combined StarDust", NAVY]].forEach(([m, c], i) => tag(s, 0.7 + i * 2.45, 3.78, 2.25, m, c, "FFFFFF", 12));
  T(s, [
    { text: "False-positive rate", options: { bold: true } }, { text: "  FP/(FP+TN)      ", options: {} },
    { text: "Missed-event rate", options: { bold: true } }, { text: "  FN/(FN+TP)", options: { breakLine: true } },
    { text: "Detection delay", options: { bold: true } }, { text: "  onset → alert      ", options: {} },
    { text: "Uncertain-output rate", options: { bold: true } }, { text: "      ", options: {} },
    { text: "Valid-data fraction", options: { bold: true } },
  ], { x: 0.7, y: 4.2, w: 7.5, h: 0.75, fontSize: 13, color: NAVY, paraSpaceAfter: 4 });
  T(s, "Ground truth comes from rulers, reference weights and logged debris placement - never from StarDust's own output.", { x: 0.7, y: 4.98, w: 7.5, h: 0.45, fontSize: 11, italic: true, color: SLATE });
  // go / no-go
  RR(s, { x: 0.5, y: 5.65, w: 7.85, h: 1.25, fill: { color: "FFFFFF" }, line: { color: ORANGE, width: 1.25 } });
  T(s, "Go / no-go gates", { x: 0.7, y: 5.72, w: 7.4, h: 0.3, fontSize: 13, bold: true, color: ORANGE });
  T(s, [
    { text: "Gate A: ", options: { bold: true } }, { text: "Δh and T changes clearly exceed sensor uncertainty, or we change sensor/site.", options: { breakLine: true } },
    { text: "Gate B: ", options: { bold: true } }, { text: "combined logic beats both single-signal methods, or we recommend the simpler one.", options: {} },
  ], { x: 0.7, y: 6.04, w: 7.5, h: 0.8, fontSize: 12, color: NAVY, paraSpaceAfter: 3 });
  // budget
  RR(s, { x: 8.6, y: 1.5, w: 4.23, h: 5.4, fill: { color: "FFFFFF" }, line: { color: LINE, width: 1 } });
  T(s, "Bench budget (INR)", { x: 8.8, y: 1.58, w: 3.9, h: 0.32, fontSize: 14, bold: true });
  const bud = [["ESP32, 2 level probes, load cell, HX711, logging, wiring, fixtures", "3,400"], ["Transparent channel + leak tray", "1,800"], ["Pump, hoses, reservoir", "1,700"], ["Model boom, mooring, frame", "650"], ["Adjustable outlet weir", "350"], ["Reference rulers, weights, flow check", "450"], ["Fabrication, misc.", "300"], ["Base total", "8,650"], ["15% reserve", "1,297.50"], ["Planned total (rounded)", "9,950"]];
  const bt = bud.map(([a, b], i) => {
    const strong = i >= 7, fin = i === 9;
    const o = { fontSize: fin ? 13 : 11, bold: strong, color: fin ? "FFFFFF" : NAVY, fill: { color: fin ? NAVY : strong ? TEAL_L : "FFFFFF" }, valign: "middle" };
    return [{ text: a, options: o }, { text: b, options: Object.assign({}, o, { align: "right" }) }];
  });
  s.addTable(bt, { x: 8.75, y: 1.98, w: 3.93, colW: [2.98, 0.95], rowH: [0.55, 0.33, 0.33, 0.33, 0.33, 0.4, 0.33, 0.33, 0.33, 0.4], fontFace: "Calibri", border: { type: "solid", color: "E6EBF0", pt: 0.75 }, margin: [0.02, 0.06, 0.02, 0.06] });
  T(s, "Planning allowances, not supplier quotes. Assumes a borrowed laptop and tools. Not a field installation price: rated sensors, enclosure, power and servicing are extra and site-specific.", { x: 8.8, y: 6.0, w: 3.9, h: 0.85, fontSize: 10, italic: true, color: SLATE });
  s.addNotes(NOTES[6]);
}

// =============== SLIDE 7 - IMPACT & CLOSE ===============
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  title(s, "Impact, scalability and next steps", "Scale only what the evidence earns");
  // roadmap
  const road = [["1", "Bench verification", "Gates A + B"], ["2", "Permitted site survey", "Malad Creek catchment candidate"], ["3", "One-site pilot", "with an assigned crew"], ["4", "Measured evaluation", "vs. a baseline period"], ["5", "Potential expansion", "re-calibrate each site"]];
  road.forEach(([n, a, b], i) => {
    const x = 0.5 + i * 2.48;
    s.addShape(pres.shapes.CHEVRON, { x, y: 1.55, w: 2.4, h: 0.95, fill: { color: i === 0 ? NAVY : i < 3 ? TEAL : "7FB8BE" }, line: { color: "FFFFFF" } });
    T(s, a, { x: x + 0.55, y: 1.68, w: 1.45, h: 0.7, fontSize: 12, bold: true, color: "FFFFFF", valign: "middle", align: "center" });
    T(s, b, { x: x + 0.1, y: 2.56, w: 2.2, h: 0.4, fontSize: 11, color: SLATE, align: "center" });
  });
  // workflow
  RR(s, { x: 0.5, y: 3.15, w: 6.0, h: 2.05, fill: { color: GREEN_L }, line: { color: GREEN_L } });
  T(s, "How the city would use it", { x: 0.7, y: 3.23, w: 5.6, h: 0.32, fontSize: 14, bold: true, color: GREEN });
  const wf = ["Condition flag", "Engineer review", "Crew inspection", "Clear if needed", "Recovery verified"];
  wf.forEach((w, i) => {
    const x = 0.7 + i * 1.15;
    ST(s, pres.shapes.ROUNDED_RECTANGLE, w, { x, y: 3.7, w: 1.02, h: 0.9, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: GREEN, width: 1 }, fontSize: 12, bold: true, color: NAVY, align: "center", valign: "middle" });
    if (i < 4) LN(s, x + 1.03, 4.15, 0.11, 0, GREEN, { arrow: true });
  });
  T(s, "Open conditions stay open until readings recover and the action is logged.", { x: 0.7, y: 4.7, w: 5.6, h: 0.4, fontSize: 12, italic: true, color: NAVY });
  // what we measure
  RR(s, { x: 6.75, y: 3.15, w: 6.08, h: 2.05, fill: { color: BG_ALT }, line: { color: BG_ALT } });
  T(s, "What a pilot would measure", { x: 6.95, y: 3.23, w: 5.7, h: 0.32, fontSize: 14, bold: true });
  T(s, [
    { text: "Alert-to-inspection time (min)", options: { bullet: true, breakLine: true } },
    { text: "Inspections and maintenance visits", options: { bullet: true, breakLine: true } },
    { text: "False alerts and missed events", options: { bullet: true, breakLine: true } },
    { text: "Plastic collected, weighed independently (kg)", options: { bullet: true, breakLine: true } },
    { text: "Disposal destination", options: { bullet: true, breakLine: true } },
    { text: "Operating and servicing cost (₹)", options: { bullet: true } },
  ], { x: 6.95, y: 3.58, w: 5.75, h: 1.6, fontSize: 12, color: NAVY, paraSpaceAfter: 1 });
  // prospective impact strip
  T(s, [
    { text: "Prospective impact, until measured: ", options: { bold: true, color: TEAL } },
    { text: "fewer wasted visits, faster clearing of loaded booms, fewer release events, an evidence log for O&M contracts. Fits existing booms in other Indian river and coastal cities with per-site calibration. We will not credit sensors with plastic the boom already catches." },
  ], { x: 0.5, y: 5.35, w: 12.3, h: 0.6, fontSize: 13, color: NAVY });
  // close
  RR(s, { x: 0.5, y: 6.05, w: 12.33, h: 0.88, fill: { color: NAVY }, line: { color: NAVY } });
  T(s, "We are not asking you to believe StarDust works. We are asking to build the test that shows whether it does.", { x: 0.75, y: 6.1, w: 11.9, h: 0.78, fontSize: 18, bold: true, color: "FFFFFF", valign: "middle" });
  s.addNotes(NOTES[7]);
}

// =============== APPENDIX ===============
const appx = (kicker, head) => { const s = pres.addSlide({ masterName: "CONTENT" }); title(s, "Appendix  |  " + kicker, head); return s; };
{
  const s = appx("A1 Interfaces and calibration", "Sensor interfaces and calibration steps");
  const it = [["Signal", "Device (bench)", "ESP32 interface", "Calibration / check"],
    ["Upstream level", "JSN-SR04T-class ultrasonic", "TRIG GPIO; ECHO via divider / level shifter to 3.3 V", "Reference ruler distances; blind zone; surveyed z_A"],
    ["Downstream level", "JSN-SR04T-class ultrasonic", "Same; fired after A to avoid cross-talk", "Same; surveyed z_B on common datum"],
    ["Mooring tension", "Bar load cell in fixture + HX711", "DOUT / SCK digital pins", "Zero + span with reference weights through actual fixture; creep, hysteresis"],
    ["Logging", "microSD (SPI) or USB serial", "SPI / UART", "Raw + derived + validity + versions every sample"],
    ["Indication", "LED / buzzer", "GPIO (driver if needed)", "Visible state + reason code"]];
  s.addTable(it.map((r, ri) => r.map((v) => ({ text: v, options: ri === 0 ? { bold: true, color: "FFFFFF", fill: { color: NAVY } } : { fill: { color: ri % 2 ? "FFFFFF" : BG_ALT } } }))), { x: 0.5, y: 1.55, w: 12.3, colW: [2.0, 2.9, 3.6, 3.8], fontSize: 12, fontFace: "Calibri", color: NAVY, border: { type: "solid", color: LINE, pt: 0.75 }, rowH: 0.5, valign: "middle" });
  box(s, 0.5, 4.85, 6.0, 2.05, "Worked example (illustrative, not a threshold)", "z_A = 2.00 m, d_A = 0.80 m → h_A = 1.20 m\nz_B = 2.10 m, d_B = 1.00 m → h_B = 1.10 m\nΔh = 0.10 m, while raw d_A − d_B = −0.20 m (wrong).", { fill: TEAL_L, line: TEAL_L, bs: 13 });
  box(s, 6.8, 4.85, 6.0, 2.05, "Uncertainty is a decision gate", "First estimate u(Δh) ≈ √(u_A² + u_B²) for independent errors; datum and bracket errors handled separately. A Δh inside its uncertainty is not evidence. Load in newtons, not kg; record zero drift.", { fill: ORANGE_L, line: ORANGE_L, bs: 13 });
  s.addNotes(NOTES.A1);
}
{
  const s = appx("A2 Test matrix and metrics", "Proposed test matrix: 60 evaluation runs");
  box(s, 0.5, 1.55, 6.0, 2.3, "Matrix (plan, not completed)", "3 debris states (clean, partial, heavy)\n× 2 flow settings × 2 downstream levels\n× 5 physical repeats = 60 runs\nRun order randomised; rig reset between runs; calibration runs kept separate from evaluation runs.", { bs: 13 });
  box(s, 6.8, 1.55, 6.0, 2.3, "Event definition", "An 'event' is a pre-defined debris restriction placed and logged by the operator before the run. StarDust's output is never used as its own ground truth. Adjacent samples in one run are not independent trials.", { bs: 13 });
  const m = [["Metric", "Definition", "Report as"], ["False-positive rate", "FP / (FP + TN)", "raw counts + rate"], ["Missed-event rate", "FN / (FN + TP)", "raw counts + rate"], ["Detection delay", "event onset → first qualifying alert", "median and range (s)"], ["Uncertain-output rate", "UNCERTAIN or FAULT outputs / all decisions", "separate, never counted as correct"], ["Valid-data fraction", "valid samples / all samples, per channel", "per run"]];
  s.addTable(m.map((r, ri) => r.map((v) => ({ text: v, options: ri === 0 ? { bold: true, color: "FFFFFF", fill: { color: NAVY } } : { fill: { color: ri % 2 ? "FFFFFF" : BG_ALT } } }))), { x: 0.5, y: 4.1, w: 12.3, colW: [2.8, 5.5, 4.0], fontSize: 12, fontFace: "Calibri", color: NAVY, border: { type: "solid", color: LINE, pt: 0.75 }, rowH: 0.45, valign: "middle" });
  s.addNotes(NOTES.A2);
}
{
  const s = appx("A3 Budget assumptions and field cost", "Bench cost is a learning budget, not a price");
  box(s, 0.5, 1.55, 6.0, 2.6, "Bench arithmetic", "Base 3,400 + 1,800 + 1,700 + 650 + 350 + 450 + 300 = ₹8,650\n15% reserve = ₹1,297.50 → ₹9,947.50 → rounded ₹9,950\nTeam ceiling ₹12,000 → about ₹2,050 headroom", { bs: 14 });
  box(s, 6.8, 1.55, 6.0, 2.6, "Field cost items (quotes needed)", "Rated non-contact level sensors and brackets; rated inline load link and shackles; IP-rated enclosure; solar/battery or mains power; GSM/LoRa link (optional); survey, installation, commissioning; cleaning, recalibration and crew time.", { bs: 14 });
  box(s, 0.5, 4.4, 12.3, 2.5, "Value test, not a promise", "Annual value ≈ avoided unnecessary visits + documented avoided boom downtime/damage − annualised installed cost − added servicing. We have no measured inputs for this yet. A staffed site with cheap daily checks may not justify StarDust; a multi-site operator with limited crews is the more plausible buyer. Willingness to pay is unverified.", { bs: 14, fill: BG_ALT, line: BG_ALT });
  s.addNotes(NOTES.A3);
}
{
  const s = appx("A4 Limitations and deployment risks", "What could break the idea");
  const rk = [["Risk", "Effect", "Response"], ["Small head across a floating boom", "Δh lost in noise", "Gate A; choose site with measurable head"], ["Tide / backwater / reversal", "Ambiguous hydraulics", "Operating envelope; UNCERTAIN state"], ["Foam, spray, condensation", "Bad range readings", "Validity flags; mounting tests"], ["Bracket or datum movement", "False Δh", "Survey checks; recalibrate after remount"], ["Load-cell drift, fixture friction", "Wrong tension", "Zero/span, creep checks"], ["Slack or shifted mooring", "Misleading load", "Inspection; UNCERTAIN"], ["Load path is structural", "Safety risk in field", "Rated link and engineering review only"], ["Corrosion, fouling, theft", "Drift, loss", "Field-rated materials; service plan"], ["No crew responds", "Alert achieves nothing", "Agree ownership before pilot"]];
  s.addTable(rk.map((r, ri) => r.map((v) => ({ text: v, options: ri === 0 ? { bold: true, color: "FFFFFF", fill: { color: NAVY } } : { fill: { color: ri % 2 ? "FFFFFF" : BG_ALT } } }))), { x: 0.5, y: 1.55, w: 12.3, colW: [3.9, 3.4, 5.0], fontSize: 12, fontFace: "Calibri", color: NAVY, border: { type: "solid", color: LINE, pt: 0.75 }, rowH: 0.48, valign: "middle" });
  s.addNotes(NOTES.A4);
}
{
  const s = appx("A5 References", "Sources (accessed Oct 2026)");
  const refs = [
    "Techfest IIT Bombay, InnovateX 2026-27 competition brief (Innovatex_3_compressed.pdf, supplied). techfest.org/competitions/innovatex",
    "Aquasition, 'Trash screen monitoring systems', 2019. aquasition.co.uk/2019/11/10/trash-screen-monitoring-systems/",
    "AMETEK, 'Differential measurement across a traveling screen' (application note). ametekusg.com/learningzone/application-notes/",
    "Ocean Engineering (2022), trash-net mooring load study, sciencedirect.com/science/article/abs/pii/S002980182202827X - abstract only, full text not accessed",
    "IPT Brazil / IAHR, scale trash-boom towing-tank and line-load studies. ipt.br/?p=47454; iahr.org/library/info?pid=21215",
    "Trelleborg SmartHook mooring load monitoring (example of commercial load monitoring). trelleborg.com",
    "Free Press Journal, 'BMC approves ₹14.5-crore contract to maintain trash boom systems...', 30 Jul 2026",
    "Citizen Matters, 'How Mumbai's most polluted river is being cleaned up' (8 boom sites, Oct 2022 reporting)",
    "JSN-SR04T 2.0 datasheet (robu.in) and HX711 datasheet (robu.in) - component references only",
  ];
  T(s, refs.map((r, i) => ({ text: r, options: { bullet: { type: "number" }, breakLine: i < refs.length - 1 } })), { x: 0.5, y: 1.55, w: 12.3, h: 5.3, fontSize: 13, color: NAVY, paraSpaceAfter: 6 });
  s.addNotes(NOTES.A5);
}

pres.writeFile({ fileName: "../StarDust_InnovateX_Round1_Deck.pptx" }).then((f) => console.log("wrote", f));

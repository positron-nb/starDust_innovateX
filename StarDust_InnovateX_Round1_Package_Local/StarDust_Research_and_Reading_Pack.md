# StarDust research and reading pack

Labels used throughout: **[Published]** = stated by an external source (cited). **[Our design]** = the team's proposal. **[Illustrative]** = example for explanation only. Nothing here is a measured StarDust result.

## 1. Competition requirements (InnovateX 2026-27, supplied brief)

- Theme 3 asks how technology can "monitor, intercept, and reduce" plastic leakage into Mumbai's coastal and urban drainage networks, addressing a specific source with a feasibility and implementation strategy. [Published, brief p.4]
- Round 1 is a physical pitch at the regional zonal centre covering team information (name, Team ID, theme number, contacts), problem statement, background and existing solutions, proposed solution, and impact and scalability. Ten minutes per team; top five per zonal centre qualify. [Published, brief p.5]
- Evaluation criteria: creativity and novelty; functionality and usability; cost and market value; technical implementation and feasibility; regional scalability; environmental and socioeconomic impact; design and ergonomics; problem-centric bonus for deep local understanding. **No weights are published.** [Published, brief pp.7-8]
- **Inconsistency to resolve:** p.6 says "You do not need to make any submissions for Round 1", while p.6 also says participants "must submit their Abstract Submission and Final Report on the website", and p.5 calls Round 1 "Abstract Submission & Presentation". The official page techfest.org/competitions/innovatex loads as a script-rendered page that we could not read automatically (Oct 2026). **Team leader must check the portal and the Doubt section** for abstract format, word limit and zonal date.
- Round 2: report and working prototype by 1 Dec 2026; finals at IIT Bombay, 15-18 Dec 2026. [Published, brief p.6]

## 2. Local context: Mumbai

- About 5 million kg (5,000 t) of plastic per year is estimated to flow from Mumbai's waterways, creeks and nullahs to the Arabian Sea (survey estimate quoted in the brief; the original survey is not named). [Published, brief p.4]
- BMC commissioned trash booms in July 2022 after National Green Tribunal directions. October 2022 reporting listed eight locations (Mithi at BKC link bridge, Oshiwara, Poisar, Dahisar, Vakola and nullahs), installation cost ₹45.2 crore including three years of collection and disposal, and about 10,500 m³ of floating waste removed in three months. [Published, Hindustan Times / Citizen Matters as summarised by search; primary articles not opened by us. Medium confidence.]
- On 30 Jul 2026 BMC approved a ₹14.5 crore, two-year O&M contract for trash booms on six rivers and nullahs near the western-suburb mangrove belts; the previous contract expired 30 Sep 2025. [Published, Free Press Journal, opened by us.] The article does not name the six rivers or give a monitoring or clearing schedule.
- Environmentalists have criticised booms as costly and ineffective. [Published, Citizen Matters.] Useful for honesty: StarDust improves *maintenance of* booms; it does not argue booms are the best intervention.
- Malad Creek is named in the brief as an example installation site. Our team has not surveyed it. [Our design: candidate only]

## 3. Existing approaches

| Approach | What is published | What it does not settle for us |
|---|---|---|
| Differential level across screens | AMETEK app note: two transmitters up/downstream at the same height; the difference grows as the screen clogs; set point triggers alarm or cleaning. [Published] | Designed for fixed screens; floating booms may give small head differences. |
| Trash-screen monitoring products | Aquasition: single-level, differential-level and camera systems; wireless, battery-powered; email/SMS alarms. [Published, vendor claims] | Vendor performance not independently verified by us. |
| Mooring-load monitoring | Commercial port systems (e.g. Trelleborg SmartHook) measure line loads with overload alarms. [Published] | Not designed for debris inference. |
| Trash-boom line loads | IPT Brazil/IAHR scale towing-tank work found line tension and retention vary with velocity and debris. Ocean Engineering 2022 study on trash-net mooring loads (abstract only; full text not accessed). [Published] | Research, not an inspection decision system. |

**Takeaway:** each of StarDust's measurements is established. The open question, and our proposed contribution, is whether a site-calibrated combination with explicit uncertainty improves inspection decisions over simpler rules.

## 4. Technical principles

### 4.1 Water elevation and Δh [Our design]
- h = z − d (surveyed sensor elevation minus measured distance), on one datum.
- Δh = h_up − h_down.
- [Illustrative] z_A 2.00, d_A 0.80 → 1.20 m; z_B 2.10, d_B 1.00 → 1.10 m; Δh = 0.10 m. Raw d_A − d_B = −0.20 m is wrong.

### 4.2 Why debris may raise Δh and tension
Accumulated debris increases the blocked area and drag; that can raise upstream level and the force the mooring resists. Faster flow alone also raises drag (force grows roughly with velocity squared for bluff bodies, a standard fluid-mechanics result), which is why tension alone is ambiguous. Backwater raises downstream level and reduces Δh without any change in debris.

### 4.3 Load measurement
Load cell (strain-gauge bridge) → HX711 24-bit ADC → ESP32 via DOUT/SCK. T[N] = k × (raw − zero). Calibrate through the actual fixture with reference masses (F = m·g). Record drift, creep and hysteresis.

### 4.4 Ultrasonic ranging
Time of flight × speed of sound / 2. Speed of sound changes with air temperature (about 0.6 m/s per °C), so a temperature reading or correction belongs in field design. The blind zone, beam width, foam and condensation affect readings. The 5 V echo needs level shifting to 3.3 V. Fire the probes one after the other.

### 4.5 Uncertainty
For independent errors, u(Δh) ≈ √(u_A² + u_B²). Datum and bracket errors are separate. A change inside its uncertainty is not evidence (Gate A).

## 5. Decision logic [Our design]
Validity → operating envelope → filter + baseline + persistence → NORMAL / WATCH / INSPECTION REQUEST; with FAULT and UNCERTAIN as explicit outputs and independent high-water and high-load limits that always remain active. Thresholds are not yet set.

## 6. Test plan summary
See `StarDust_Bench_Test_and_Demo_Plan.md`. Five challenge phases (A-E), three frozen methods, 60-run matrix, five metrics, Gates A-D.

## 7. Cost assumptions
Bench ₹8,650 base + 15% (₹1,297.50) = ₹9,947.50 → ₹9,950. Planning allowances, not quotes. Field costs unknown pending site quotations.

## 8. Limitations
Small head across floating booms; tides; foam and spray; datum movement; load-cell drift; slack mooring; the structural load path; corrosion and theft; no agreed operator; tabletop scale ≠ monsoon hydraulics; no novelty or patent clearance.

## 9. Glossary
**Boom:** floating barrier with skirt. **Mooring:** line and anchor holding the boom. **Datum:** common vertical reference. **Δh:** upstream minus downstream water elevation. **HX711:** load-cell ADC. **Backwater:** raised downstream level (tide or obstruction). **Held-out run:** a test run not used to tune rules. **False-positive rate:** FP/(FP+TN). **Miss rate:** FN/(FN+TP). **Persistence window:** how long a change must last before it counts.

## 10. References (accessed Oct 2026)
1. Techfest IIT Bombay, InnovateX 2026-27 brief (Innovatex_3_compressed.pdf). https://techfest.org/competitions/innovatex. Page not machine-readable to us.
2. Aquasition, Trash screen monitoring systems (2019). https://www.aquasition.co.uk/2019/11/10/trash-screen-monitoring-systems/ (opened)
3. AMETEK, Differential measurement across a traveling screen. https://www.ametekusg.com/learningzone/application-notes/differential-measurement-traveling-screen (opened)
4. Ocean Engineering (2022), trash-net mooring study. https://www.sciencedirect.com/science/article/abs/pii/S002980182202827X (HTTP 403 for us; cited from the team's prior abstract read)
5. IPT Brazil trash boom project https://ipt.br/?p=47454; IAHR https://www.iahr.org/library/info?pid=21215 (seen via search summary)
6. Trelleborg SmartHook load monitoring. https://www.trelleborg.com/en/marine-and-infrastructure/products-solutions-and-services/marine/docking-and-mooring/mooring-load-monitoring/smarthook-load-monitoring-system
7. Free Press Journal, BMC approves ₹14.5-crore contract to maintain trash boom systems (30 Jul 2026). https://freepressjournal.in/mumbai/mumbai-bmc-approves-145-crore-contract-to-maintain-trash-boom-systems-across-6-rivers-and-nullahs (opened)
8. Citizen Matters, How Mumbai's most polluted river is being cleaned up. https://citizenmatters.in/how-mumbai-most-polluted-river-is-being-cleaned-up/ (search summary only)
9. JSN-SR04T 2.0 datasheet https://robu.in/wp-content/uploads/2019/10/JSN-SR04T-2.0.pdf ; HX711 https://robu.in/wp-content/uploads/2024/04/R101046-HX711.pdf (team-supplied; not reopened)

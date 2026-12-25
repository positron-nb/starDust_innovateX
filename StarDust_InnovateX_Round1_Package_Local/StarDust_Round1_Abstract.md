# StarDust: Round 1 abstract

**Word limit:** not stated in the supplied brief, and the official page could not be read automatically. Confirm on the portal before submitting. The short version is under 150 words, the expanded version under 400.

**Team:** [TEAM NAME] | **Team ID:** [TEAM ID] | **Theme:** 3, Rising Plastic Pollution in Coastal Cities
**Members:** [Name, email, phone] × up to 4 | **Institution:** [Institution]
**Status:** Concept and validation plan. No prototype or measured results yet.

**Keywords:** trash boom, stormwater drain, floating plastic, differential water level, mooring tension, ESP32, condition monitoring, inspection decision support, Mumbai

## Short version (≈140 words)

Mumbai uses floating trash booms on rivers and nullahs to intercept packaging plastic before it reaches creeks and the sea, but a boom's condition between clearing visits is not visible. StarDust is a proposed low-cost retrofit for existing booms. Two ultrasonic probes give upstream and downstream water elevations on a common datum, and a load cell with an HX711 measures tension in one mooring line. An ESP32 checks data validity, compares readings with a clean-barrier baseline, and outputs NORMAL, WATCH, INSPECTION REQUEST, UNCERTAIN or FAULT for a human crew. Independent high-water and high-load warnings always remain active. Our contribution is not the sensors, which exist, but a tested decision method: a ₹9,950 bench rig will compare level-only, tension-only and combined logic under debris, flow-change, backwater and sensor-fault conditions. The proposed pilot area is the Malad Creek catchment, subject to survey and permission.

## Expanded version (≈370 words)

**Problem.** The InnovateX brief cites a survey estimate of about 5,000 tonnes of plastic per year flowing from Mumbai's waterways and nullahs to the Arabian Sea. BMC has operated trash booms since July 2022 and in July 2026 approved a ₹14.5 crore two-year O&M contract for booms on six rivers and nullahs. Booms only work while they are cleared in time; accumulated debris can restrict flow and overload moorings, causing overtopping, bypass or damage. Clearing is periodic, and we found no public record of condition monitoring between visits.

**Existing solutions.** Differential-level and camera monitoring are sold for fixed trash screens, and mooring-load monitoring exists in ports and in boom research. Each signal alone is ambiguous: level responds to flood flow and tide, and tension responds to plain velocity.

**Proposed solution.** StarDust retrofits an existing boom with two non-contact level probes (upstream and downstream, converted to elevations on one surveyed datum) and a load cell on one mooring line. An ESP32 timestamps and calibrates samples, applies validity checks, refuses to judge outside its calibrated operating range, and requires persistent change before raising an INSPECTION REQUEST. Faults and uncertainty are explicit outputs. Raw data are logged locally; communications are optional. A drainage engineer reviews each request and a crew inspects, clears if needed and confirms recovery.

**Contribution and validation.** We do not claim that combining sensors is new. We propose to test whether combined hydraulic and mechanical evidence improves inspection decisions enough to justify its cost. A recirculating tabletop channel (planned ₹9,950 including a 15% reserve) will run clean, debris, flow-change, backwater and fault/recovery phases. Three frozen rule sets (level-only, tension-only, combined) will be scored on the same held-out runs for false-positive rate, missed-event rate, detection delay, uncertain-output rate and valid-data fraction. Go/no-go gates stop the project if signals are not resolvable or combined logic adds no value.

**Impact and scalability.** If validated, a staged route follows: a permitted survey in the Malad Creek catchment, a one-site pilot, and measured evaluation of alert-to-inspection time, visits, false alerts, independently weighed plastic, disposal and cost. The retrofit could then be adapted to existing booms in other Indian river and coastal cities with per-site calibration. All environmental and financial benefits remain prospective until measured.

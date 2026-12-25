# StarDust bench test and demo plan

Status: **plan only.** Nothing below has been run. Record raw data in `StarDust_Bench_Data_Template.csv`.

## 1. Rig
Transparent channel with leak tray; reservoir, pump and return hose; adjustable outlet weir (downstream level); model boom with skirt; model mooring line anchored upstream through a bar load cell in a guided fixture; two ultrasonic probes on rigid posts at surveyed heights; ESP32 + HX711; microSD or laptop serial log; LED/buzzer. Keep mains and pump wiring away from water and use a protected low-voltage supply.

## 2. Calibration (before any evaluation)
1. **Datum:** mark a common reference; measure each probe face elevation z_A, z_B (±1 mm ruler). Record.
2. **Distance:** at ≥5 known distances per probe, 30 samples each → bias, standard deviation, blind zone, beam interference.
3. **Force:** zero; apply ≥5 reference masses through the actual fixture (F = m·9.81). Load and unload → calibration factor k, hysteresis. Hold 10 min → creep. Repeat at the end of the day → drift.
4. **Flow check:** bucket-and-stopwatch volume per time for each pump setting (3 repeats).
5. **Gate A check:** compare expected Δh and T changes in debris runs with the measured noise. If change < 3 × σ, stop and revise sensor, geometry or site.

## 3. Independent ground truth
Event = a pre-defined debris load (clean / partial / heavy, with mass and covered length logged), placed by the operator before the run and recorded on paper with a timestamp. Downstream level read from a ruler. StarDust output is never ground truth.

## 4. Challenge phases
| Phase | Condition | What it tests |
|---|---|---|
| A | Clean boom, flows Q1 and Q2 | Baseline envelope |
| B | Add debris at fixed flow | True event detection, delay |
| C | Clean boom, change flow | False alarms from flow |
| D | Raise outlet weir (backwater) | Hydraulic confounding |
| E | Unplug or block probe B; stale data; clear debris | FAULT handling, independent limits, recovery |

## 5. Matrix
3 debris states × 2 flows × 2 downstream levels × 5 repeats = **60 evaluation runs**, randomised order, physical reset between runs. Calibration and tuning runs are separate and never reused. If time is short, report the exact subset run.

## 6. Fair comparison
Before evaluation, freeze and version three rule sets (thresholds and persistence chosen on tuning runs only):
- **Level-only:** INSPECT if Δh − baseline > θ_h for ≥ t_p.
- **Tension-only:** INSPECT if T − baseline > θ_T for ≥ t_p.
- **Combined:** the full StarDust state logic.
Run all three on the same logged data (offline replay is acceptable and fairer).

## 7. Metrics (per method, with raw counts)
- False-positive rate = FP / (FP + TN)
- Missed-event rate = FN / (FN + TP)
- Detection delay = debris placed → first INSPECT (median, range)
- Uncertain-output rate = (UNCERTAIN + FAULT) / all decisions, reported separately and never counted as correct
- Valid-data fraction per channel
- Recovery: time from clearing to return to NORMAL

## 8. Go / no-go
- **Gate A (measurability):** signal change ≥ 3σ of noise in debris runs. Otherwise no clog-detection claim.
- **Gate B (incremental value):** combined has fewer FP than level-only and tension-only at a miss rate no worse than either, or a clearly better trade-off agreed beforehand. Otherwise recommend the simpler method.
- **Gate C (site/operator):** permitted, safe mounting; rated load path; named responder; acceptable servicing cost.
- **Gate D (pilot):** one-site data on reliability, false alerts, response and maintenance.

## 9. Demo (Round 2, 3-4 min)
Clean baseline → add debris → INSPECT shown with reason → raise flow on a clean boom → WATCH, not INSPECT → unplug probe B → FAULT while the load limit stays live → clear debris → recovery to NORMAL. Show the live log, not a mock dashboard.

## 10. Safety
Low-voltage DC near water only; residual-current protected socket for the pump; spill tray; collect all sample debris after testing.

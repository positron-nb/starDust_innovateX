# StarDust judge Q&A bank

Rule for every answer: **direct answer first (one sentence), then the reason, then the limit.** Under 30 seconds. Never invent a number.

## A. Novelty and existing solutions

**1. What is new about StarDust if differential-level monitoring already exists?**
Differential level is not new; AMETEK and Aquasition use it on screens. Our proposed contribution is the decision layer: combining it with mooring tension, explicit UNCERTAIN/FAULT states, and a fair test against level-only and tension-only rules on a floating boom. If combined sensing does not beat the simpler methods, that finding is the result.

**2. Isn't this just an ESP32 with three sensors?**
The hardware is ordinary on purpose: cheap, replaceable, easy to service. The engineering is in calibration to a common datum, validity checks, the state logic and the comparison experiment.

**3. Has anyone combined level and tension on trash booms before?**
In our search we did not find a product that does; boom-load research exists (IPT Brazil/IAHR, an Ocean Engineering study). A limited search is not proof of novelty, so we do not claim to be first.

**4. Why not cameras?**
Cameras are a valid alternative, and Aquasition sells them. They need light, a clean lens and someone to look, and they give no force data. A camera could be added later for verification; it is outside our current scope.

**5. Why not just use one upstream level sensor?**
Upstream level rises with flood flow and tide as well as debris. The downstream reference removes part of that, and tension adds a mechanical clue. Whether that extra is worth it is our Gate B.

## B. Sensor selection and calibration

**6. Why ultrasonic and not pressure sensors?**
Non-contact probes avoid fouling in a dirty nullah and are cheap for a bench rig. Field choice could change to radar or rated pressure transducers after the site survey.

**7. What is the JSN-SR04T blind zone and does it matter?**
It has a minimum range (blind zone) stated in its datasheet; we will measure our unit's actual value. We mount the probe above that distance and check it in calibration.

**8. How do you get Δh if the sensors are at different heights?**
Each probe's distance is subtracted from its surveyed elevation on a common datum: h = z − d, then Δh = h_up − h_down. Raw distances cannot be subtracted directly.

**9. How do you calibrate the load cell?**
Zero, then span with reference weights through the actual fixture, recorded in newtons. We log drift, creep and hysteresis.

**10. Can a hobby load cell go in a real mooring line?**
No. In the field the load path is structural and needs a rated inline load link and an engineering review. The bar load cell is for the bench only.

**11. Two ultrasonic sensors near each other: cross-talk?**
We fire them one after the other with a gap chosen from measured echo timing, and test for false echoes.

**12. 5 V sensor, 3.3 V ESP32?**
The echo line goes through a divider or level shifter. Never directly.

## C. Interpretation and false alarms

**13. How do you know a change was caused by debris and not by flow?**
We cannot know it with certainty. Debris is expected to raise both Δh and tension; higher flow on a clean boom mainly raises tension. Run C tests exactly this. Where signals disagree, the output is WATCH or UNCERTAIN, and a person inspects.

**14. What about tides and backwater?**
They change downstream level and do not cancel perfectly. Outside the calibrated range the output is UNCERTAIN, not NORMAL. Run D imitates backwater on the rig.

**15. What if one sensor fails?**
That channel goes to FAULT with a logged reason. The other channel's independent high-water or high-load warning still works.

**16. What if load is dangerous but Δh is normal?**
An independent valid high-load limit warns on its own. Combined logic never suppresses it.

**17. Two-signal AND logic will miss events. Isn't that worse?**
Possibly. AND logic can reduce false alarms and increase misses. That trade-off is measured, not assumed, and the operator chooses acceptable costs.

**18. What thresholds do you use?**
None are fixed yet. They come from clean-barrier baselines and calibration, and are frozen before evaluation.

**19. Will Δh across a floating boom be measurable at all?**
That is our biggest technical risk, Gate A. If Δh stays within sensor uncertainty, we say so and change sensor, site or approach.

## D. Experimental validity

**20. Where are your actual results?**
We have none yet, and we say so on every slide. Round 1 asks for concept, architecture and feasibility; the brief puts the prototype in Round 2. Slide 6 shows the planned test, gates and metrics.

**21. What is your ground truth?**
Debris placed and logged by the operator before each run, plus rulers and reference weights. StarDust's output is never its own ground truth.

**22. Can a tabletop rig represent a monsoon nullah?**
No, not quantitatively. It tests whether the logic separates debris from flow and backwater. Field behaviour needs a pilot.

**23. How many runs?**
Planned: 3 debris states × 2 flows × 2 downstream levels × 5 repeats = 60. If we run fewer, we report the exact subset.

**24. What happens if combined sensing does not improve the outcome?**
We report it and recommend the simpler method. Avoiding unnecessary hardware is a useful engineering result.

## E. Cost, market, operations

**25. Why should a city pay for this instead of scheduling manual inspections?**
Maybe it shouldn't, at a staffed site with cheap daily checks. The plausible case is a multi-site operator with limited crews. Value = avoided wasted visits + avoided boom damage − installed and servicing cost; we have no measured inputs yet.

**26. What does a field unit cost?**
Unknown until site quotations. ₹9,950 is the bench rig only. Field adds rated sensors, rated load link, enclosure, power, optional communication, installation and servicing.

**27. Who maintains it?**
Proposed: the asset owner funds upkeep, the drainage engineer reviews alerts, the crew acts, and the team maintains calibration during a pilot. Nothing is agreed with BMC or any contractor.

**28. Power and connectivity?**
The bench uses USB power and local logging. Field options (solar plus battery, GSM or LoRa) are site decisions. Logging continues locally if the network fails, and stale data is flagged.

**29. Corrosion, theft, vandalism?**
Real risks. They need field-rated materials, secure mounting and a service plan, all part of Gate C.

## F. Site and local context

**30. Is the proposed pilot site confirmed?**
No. Malad Creek catchment is a candidate drawn from the brief. A specific outlet needs a permitted survey, an existing boom, safe access and an assigned crew.

**31. Do Mumbai's booms actually fail?**
Reports confirm the booms exist and that their O&M has a dedicated contract (₹14.5 cr, July 2026). We have no failure statistics; recording them is part of a pilot.

**32. Where does the 5,000 tonnes figure come from?**
It is a survey estimate quoted in the official InnovateX brief. We cite it as that and do not derive any benefit from it.

## G. Impact and claims

**33. Does your device prevent flooding?**
No. It may support faster clearing; flood outcomes depend on the crew and the whole drainage system. No flood benefit has been shown.

**34. How do you establish that environmental benefits are attributable to StarDust?**
By comparing a baseline period or site, weighing collected plastic independently, recording disposal, and logging storms and crew effort. We do not credit sensors with plastic the boom would have caught anyway.

**35. Can tension tell you how much plastic is trapped?**
No. Load depends on flow, geometry and buoyancy. Plastic is weighed separately.

**36. Is there AI in it?**
No. The rules are transparent and calibrated. Machine learning would need data we do not have yet.

**37. How does it scale across India?**
The retrofit fits existing booms elsewhere, but every site needs its own survey and calibration. One universal threshold is not a scaling plan.

**38. What would make you abandon the design?**
If level change cannot be resolved, load is dominated by unrelated effects, combined logic shows no advantage, false alerts are excessive, or no operator will act on alerts.

---

## Mock jury round: 15 hardest questions (practise aloud, 20 s each)

1. Differential level already exists. What exactly is yours? (Q1)
2. Where are your results? (Q20)
3. How do you tell debris from flow? (Q13)
4. What if combined sensing is no better? (Q24)
5. Why would BMC pay instead of sending a worker? (Q25)
6. Is Malad confirmed? (Q30)
7. Does it prevent floods? (Q33)
8. How will you attribute plastic diverted to StarDust? (Q34)
9. Is Δh across a floating boom even measurable? (Q19)
10. A hobby load cell in a real mooring: safe? (Q10)
11. Tides? (Q14)
12. What is the field cost? (Q26)
13. Who acts on the alert, and is that agreed? (Q27)
14. One sensor dies during a storm. What happens? (Q15, Q16)
15. Why is this Round-2 worthy if nothing is built? (Answer: the brief asks Round 1 for architecture, design flow and feasibility; we bring a falsifiable test plan, a costed rig and gates, so Round 2 produces evidence, not a demo video.)

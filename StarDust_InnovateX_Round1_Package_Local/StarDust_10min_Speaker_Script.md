# StarDust: 10-minute Round 1 speaker script

Target: **9:10 spoken**, leaving about 50 s of the 10-minute slot (InnovateX brief, p.5). About 130 words per minute. Slides 8-12 are backup only and are not presented.

| Slide | Time | Cumulative | Speaker |
|---|---|---|---|
| 1 Hook | 1:00 | 1:00 | Member 1 (lead) |
| 2 Problem | 1:30 | 2:30 | Member 2 (local problem / economics) |
| 3 Existing solutions | 1:20 | 3:50 | Member 3 (logic / data) |
| 4 Architecture | 1:30 | 5:20 | Member 4 (hardware / calibration) |
| 5 Decision logic | 1:20 | 6:40 | Member 3 |
| 6 Validation & cost | 1:20 | 8:00 | Member 4 |
| 7 Impact & close | 1:10 | 9:10 | Member 1 |

With 2-3 members: Member 1 takes slides 1, 2 and 7; Member 2 takes slides 3, 4, 5 and 6. Hand over at slide boundaries only.

**Hard rule for everyone:** never say "detects clogs", "prevents floods", "accurate", "proven" or "results". Say "requests an inspection", "proposed", "planned test", "we expect".

---

## Slide 1: Hook (1:00)

**Say:**
> Good morning. We are Team [TEAM NAME], Team ID [TEAM ID], and we chose Theme 3, plastic pollution in coastal cities.
> Mumbai already uses floating trash booms across its rivers and nullahs to stop bottles and wrappers before they reach the creeks. Those booms work only while they are cleared in time. Between visits, nobody can see whether a boom is fine or slowly choking.
> StarDust is a proposed sensing retrofit for those existing barriers. It measures three things: the water-level difference across the barrier, the pull on one mooring line, and whether its own readings can be trusted. From that it tells the crew when an inspection is worth the trip.
> This picture is a concept illustration, not an installation. And StarDust is a monitor, not a machine: the boom catches the plastic, people clear it.

**Transition:** "First, why this matters in Mumbai specifically."

**Hinglish samjho:** Boom = paani par tairta barrier. Mooring = cable + anchor jo boom ko pakad ke rakhta hai. Hum kachra nahi uthate; hum batate hain kab jaake dekhna chahiye. Opening mein "save the planet" type line mat bolna; problem specific hai: *boom ki condition visits ke beech dikhti nahi.*

## Slide 2: Problem, user, local context (1:30)

**Say:**
> The competition brief quotes a survey estimate of about five thousand tonnes of plastic a year flowing from Mumbai's waterways and nullahs into the Arabian Sea. Our specific source is floating packaging plastic: bottles, wrappers and film carried by stormwater nullahs.
> The city has already responded. BMC commissioned trash booms in July 2022 after National Green Tribunal directions. Reporting from October 2022 lists eight locations, including the Mithi, Oshiwara, Poisar, Dahisar and Vakola. In July 2026 BMC approved a 14.5 crore, two-year contract just to operate and maintain booms on six rivers and nullahs.
> So the hardware is paid for. The weak link is timing. As debris builds up, a boom restricts flow and loads its moorings. An overloaded boom can be overtopped, bypassed or damaged and release what it held. Clearing is periodic, and we found no public record of condition monitoring between visits.
> The people who feel this: the drainage engineer deciding where crews go, the contractor with limited visits, and creek-side communities and mangroves downstream.
> For a pilot we propose the Malad Creek catchment, which the brief itself names. We have not surveyed a specific outlet, and we have no permissions or partnership yet.

**Transition:** "Monitoring trash screens is not new, so let us be honest about what exists."

**Hinglish:** 5,000 t number brief ka quoted survey estimate hai, humara measurement nahi. ₹14.5 cr sirf O&M contract hai (FPJ, 30 Jul 2026). "No public record" bolna, "nobody monitors" mat bolna; humne BMC se confirm nahi kiya.

## Slide 3: Existing solutions and the gap (1:20)

**Say:**
> This slide answers "what is new?". Every sensor we use already exists in this kind of job.
> Scheduled visual inspection is the default. Single-level and differential-level monitoring are sold for trash screens by firms like Aquasition and AMETEK: two level readings either side of a screen, alarm when the difference grows. Cameras are used too. Mooring-load monitoring exists in ports, and researchers have measured line loads on scale trash booms.
> Each has a blind spot. A level rise can be flood flow or tide, not debris. Load also rises with plain faster flow. Differential level was designed for fixed screens; across a floating boom the head difference may be small.
> So our contribution is not a component. It is site-calibrated decision support that combines a hydraulic and a mechanical signal, keeps uncertainty and sensor faults visible, and is tested head to head against level-only and tension-only monitoring. The question mark in our row is deliberate: that is our experiment.

**Transition:** "Here is how the system is put together."

**Hinglish:** Judge ka sabse bada sawaal: "Yeh toh pehle se hai." Jawab: haan, components aur differential level pehle se hain; humara contribution decision + uncertainty handling + fair comparison hai. Matrix ke dots humari reading hain published descriptions ki, lab test nahi.

## Slide 4: Architecture and working (1:30)

**Say:**
> On the left is the physical arrangement. Probe A looks down at the water upstream of the boom, probe B downstream, both on rigid posts. A load cell sits in one mooring line, which runs upstream to its anchor and holds the boom against the flow.
> Important detail: the probes measure distance, not level. We convert each to water elevation using the surveyed height of that sensor on a common datum, then take the difference, delta-h. If the probes are at different heights, subtracting raw distances gives the wrong answer.
> Tension is the load cell reading minus its zero offset, times a calibration factor, in newtons.
> On the right, the data path: the two level probes, and the load cell through an HX711 amplifier, feed an ESP32. The ESP32 timestamps each sample, applies calibration, checks validity, compares with a clean-barrier baseline and assigns a state. It logs raw data locally and drives a local alert; a remote link is optional.
> Then a person takes over: the engineer reviews the reason, the crew inspects, clears if needed, and the log closes only when readings recover.

**Transition:** "Sensors are the easy part. Deciding what a reading means is harder."

**Hinglish:** Formula yaad rakho: h = z − d; Δh = h_up − h_down. Example: z_A 2.00, d_A 0.80 → 1.20; z_B 2.10, d_B 1.00 → 1.10; Δh 0.10 m. Raw d_A − d_B = −0.20 m galat hai. JSN-SR04T ka echo 5 V hai, ESP32 3.3 V: level shifter zaroori.

## Slide 5: Decision logic and reliability (1:20)

**Say:**
> Every sample first passes a validity check: missing, out of range, impossible jump, stale. Bad data becomes FAULT with a logged reason, never silently "normal".
> Next: are we inside the flow and tide range we have calibrated? If not, the honest answer is UNCERTAIN, and we ask the operator.
> Only then do we filter, compare with the clean-barrier baseline and require the change to persist. One signal changed is WATCH. Both valid signals changed and sustained gives an INSPECTION REQUEST.
> The table on the right is why we need two signals. Debris raises both. A higher flow on a clean boom can raise tension with little head change. A tide or backwater can shift levels with no new debris. These are expected directions; testing them is the point of the rig.
> One safety rule: a valid high-water or high-load reading warns on its own, even if the other channel is faulty. A broken probe must never hide a dangerous load.
> And the boundary: StarDust requests an inspection. It does not diagnose a blockage, clear waste or guarantee flood prevention.

**Transition:** "How will we know whether any of this works?"

**Hinglish:** Paanch states: NORMAL, WATCH, INSPECTION REQUEST, UNCERTAIN, FAULT. Thresholds abhi decide nahi hue; calibration se aayenge. Independent limits ka rule zaroor bolna: judges safety logic pasand karte hain.

## Slide 6: Validation, feasibility, cost (1:20)

**Say:**
> We will build a tabletop recirculating channel: reservoir, pump, model boom, model mooring, two level probes, a load cell and an adjustable outlet weir. Planned cost 9,950 rupees, including a 15 percent reserve. These are planning allowances, not supplier quotes, and not a field price.
> The test has five challenges. A: a clean baseline. B: add debris at fixed flow. C: change the flow with a clean boom, the false-alarm trap. D: raise the downstream level to imitate backwater. E: unplug a probe, then clear debris to check recovery.
> We freeze three rule sets before evaluation, level-only, tension-only and combined, and run them on the same held-out runs. We report false-positive rate, missed-event rate, detection delay, uncertain-output rate and valid-data fraction, with raw counts. Ground truth comes from rulers, weights and logged debris placement.
> Two gates. Gate A: are the signals bigger than sensor noise? Gate B: does combined beat both single-signal methods? If not, we will say so and recommend the simpler method.
> None of these tests has been run yet. This is the plan, not results.

**Transition:** "If it passes, here is the route to real impact."

**Hinglish:** 8,650 + 15% (1,297.50) = 9,947.50 → 9,950. Budget ceiling 12,000, headroom ~2,050. "Prove us wrong" line confidence dikhati hai, defensiveness nahi.

## Slide 7: Impact, scalability, close (1:10)

**Say:**
> The route is staged, and each step must earn the next: bench verification, a permitted site survey in the Malad Creek catchment, a one-site pilot with an assigned crew, measured evaluation against a baseline period, and only then expansion, re-calibrating at every site.
> In use, StarDust raises a condition flag; an engineer reviews it; a crew inspects, clears if needed, and the case closes only when readings recover.
> A pilot would measure alert-to-inspection time, the number of visits, false alerts and missed events, plastic weighed independently, where it was disposed of, and the running cost.
> The benefits, fewer wasted visits, faster clearing and fewer release events, are prospective until measured. The same retrofit could fit existing booms in other Indian cities with per-site calibration.
> We are not asking you to believe StarDust works. We are asking to build the test that shows whether it does. Thank you.

---

## 60-second informal explanation (corridor / judge walk-by)

> "Mumbai has floating trash booms in its nullahs. They catch plastic, but only if someone clears them in time, and right now nobody can see a boom's condition between visits. StarDust bolts onto an existing boom: two ultrasonic sensors read water level just before and after it, and a load cell reads how hard one mooring cable is pulling. An ESP32 checks whether the readings are valid, compares them with the clean-boom baseline and says normal, watch, inspect, uncertain or fault. A crew then goes and checks. We don't claim it beats simpler monitoring yet. Our ₹9,950 bench rig is built to test exactly that against level-only and tension-only rules, including flow changes and backwater that could fool a single sensor."

**Hinglish version:** "Bhai, nale mein jo floating boom laga hota hai, StarDust uska monitor hai. Do sensor boom ke aage-peeche paani ka level, ek load cell cable ka khinchaav. ESP32 data check karke batata hai: sab theek, dhyan do, inspection chahiye, pakka nahi pata, ya sensor kharab. Crew jaake check karti hai. Humara test yeh dikhayega ki dono signals saath mein single sensor se better decision dete hain ya nahi."

## Rehearsal notes

- Rehearse with a stopwatch three times; if over 9:30, cut the slide 2 user list and the slide 4 formula narration (it stays on screen).
- Point at the diagram while speaking; do not read the slide.
- If a judge interrupts, answer in under 20 seconds and return: "...and that is exactly what slide 6 tests."

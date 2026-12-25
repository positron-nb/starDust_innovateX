// Speaker notes per slide. Script text matches StarDust_10min_Speaker_Script.md.
module.exports = {
1: `[0:00-1:00 | Speaker: Member 1]
SCRIPT: Good morning. We are Team [TEAM NAME], Team ID [TEAM ID], and we chose Theme 3, plastic pollution in coastal cities.
Mumbai already uses floating trash booms across its rivers and nullahs to stop bottles and wrappers before they reach the creeks. Those booms work only while they are cleared in time. Between visits, nobody can see whether a boom is fine or slowly choking.
StarDust is a proposed sensing retrofit for those existing barriers. It measures three things: the water-level difference across the barrier, the pull on one mooring line, and whether its own readings can be trusted. From that it tells the crew when an inspection is worth the trip.
This picture is a concept illustration, not an installation. And StarDust is a monitor, not a machine: the boom catches the plastic, people clear it.
TERMS: Boom = floating barrier with a skirt. Mooring = the cable and anchor holding it. Retrofit = add-on to an existing asset.
TRANSITION: First, why this matters in Mumbai specifically.`,
2: `[1:00-2:30 | Speaker: Member 2]
SCRIPT: The competition brief quotes a survey estimate of about five thousand tonnes of plastic a year flowing from Mumbai's waterways and nullahs into the Arabian Sea. Our specific source is floating packaging plastic - bottles, wrappers, film - carried by stormwater nullahs.
The city has already responded. BMC commissioned trash booms in July 2022 after National Green Tribunal directions; reporting from October 2022 lists eight locations including the Mithi, Oshiwara, Poisar, Dahisar and Vakola. In July 2026 BMC approved a 14.5 crore, two-year contract just to operate and maintain booms on six rivers and nullahs.
So the hardware is paid for. The weak link is timing. As debris builds up, a boom restricts flow and loads its moorings. An overloaded boom can be overtopped, bypassed or damaged and release what it held. Clearing is periodic and the condition between visits is not recorded.
The people who feel this: the drainage engineer deciding where crews go, the contractor with limited visits, and creek-side communities and mangroves downstream.
For a pilot we propose the Malad Creek catchment, which the brief itself names. We have not surveyed a specific outlet and we have no permissions or partnership yet.
CITATIONS: InnovateX brief p.4; Free Press Journal 30 Jul 2026; Citizen Matters / Hindustan Times Oct 2022. FPJ does not name the six rivers.
IF ASKED: We do not know the failure rate of Mumbai booms; that is exactly what a pilot would record.
TRANSITION: Monitoring trash screens is not new, so let us be honest about what exists.`,
3: `[2:30-3:50 | Speaker: Member 3]
SCRIPT: This is the slide that answers "what is new?". Every sensor we use already exists in this kind of job.
Scheduled visual inspection is the default. Single-level and differential-level monitoring are sold for trash screens by firms like Aquasition and AMETEK: two level readings either side of a screen, alarm when the difference grows. Cameras are used too. Mooring-load monitoring exists in marine ports, and researchers have measured line loads on scale trash booms.
Each has a blind spot. A level rise can be flood flow or tide, not debris. Load also rises with plain faster flow. Differential level was designed for fixed screens; across a floating boom the head difference may be small.
So our contribution is not a component. It is site-calibrated decision support that combines a hydraulic and a mechanical signal, keeps uncertainty and sensor faults visible, and is tested head to head against level-only and tension-only monitoring. The question mark in our row is deliberate: that is our experiment.
NOTE: The matrix ratings are our reading of published descriptions, not lab comparisons. Ocean Engineering paper read as abstract only.
TRANSITION: Here is how the system is put together.`,
4: `[3:50-5:20 | Speaker: Member 4]
SCRIPT: On the left is the physical arrangement. Probe A looks down at the water upstream of the boom, probe B downstream, both on rigid posts. A load cell sits in one mooring line, which runs upstream to its anchor and holds the boom against the flow.
Important detail: the probes measure distance, not level. We convert each to water elevation using the surveyed height of that sensor on a common datum, then take the difference, delta-h. If the probes are mounted at different heights, subtracting raw distances gives the wrong answer.
Tension is the load cell reading minus its zero offset, times a calibration factor, in newtons.
On the right, the data path: the two level probes and the load cell through an HX711 amplifier feed an ESP32. The ESP32 timestamps each sample, applies calibration, checks validity, compares with a clean-barrier baseline and assigns a state. It logs raw data locally and drives a local alert; remote links are optional.
Then a person takes over: the engineer reviews the reason, the crew inspects, clears if needed, and the log closes only when readings recover.
On the bench we use JSN-SR04T-class probes with the 5-volt echo level-shifted to 3.3 volts, fired one after the other to avoid cross-talk.
BOUNDARY: No automatic clearing, barrier release, camera AI or plastic weighing.
TRANSITION: Sensors are the easy part. Deciding what a reading means is harder.`,
5: `[5:20-6:40 | Speaker: Member 3]
SCRIPT: Every sample first passes a validity check: missing, out of range, impossible jump, stale. Bad data becomes FAULT with a logged reason - never silently "normal".
Next: are we inside the flow and tide range we have calibrated? If not, the honest answer is UNCERTAIN, and we ask the operator.
Only then do we filter, compare with the clean-barrier baseline and require the change to persist. One signal changed is WATCH. Both valid signals changed and sustained gives an INSPECTION REQUEST.
The table on the right is why we need two signals. Debris raises both delta-h and tension. A higher flow on a clean boom can raise tension with little head change. A tide or backwater can shift levels with no new debris. These are expected directions; testing them is the point of the rig.
One safety rule: an independently valid high-water or high-load reading warns on its own, even if the other channel is faulty. A broken probe must never hide a dangerous load.
And the boundary: StarDust requests an inspection. It does not diagnose a blockage, clear waste or guarantee flood prevention.
TRANSITION: How will we know whether any of this works?`,
6: `[6:40-8:00 | Speaker: Member 4]
SCRIPT: We will build a tabletop recirculating channel: reservoir, pump, model boom, model mooring, two level probes, load cell and an adjustable outlet weir. Total planned cost 9,950 rupees, including a 15 percent reserve. These are planning allowances, not supplier quotes, and not a field price.
The test runs five challenges: A, a clean baseline. B, add debris at fixed flow. C, change the flow with a clean boom - the false-alarm trap. D, raise the downstream level to imitate backwater. E, unplug a probe and then clear debris to check recovery.
We freeze three rule sets before evaluation - level-only, tension-only and combined - and run them on the same held-out runs. We report false-positive rate, missed-event rate, detection delay, uncertain-output rate and valid-data fraction, with raw counts. Ground truth comes from rulers, weights and logged debris placement.
Two gates. Gate A: are the signals bigger than sensor noise? Gate B: does combined beat both single-signal methods? If not, we will say so and recommend the simpler method.
None of these tests has been run yet. We are showing the plan, not results.
TRANSITION: If it passes, here is the route to real impact.`,
7: `[8:00-9:10 | Speaker: Member 1]
SCRIPT: The route is staged and each step must earn the next: bench verification, a permitted site survey in the Malad Creek catchment, a one-site pilot with an assigned crew, measured evaluation against a baseline period, and only then expansion - re-calibrating at every site.
In use, StarDust raises a condition flag; an engineer reviews it; a crew inspects, clears if needed, and the case closes only when readings recover.
A pilot would measure alert-to-inspection time, number of visits, false alerts and missed events, plastic weighed independently, where it was disposed of, and the running cost.
The benefits - fewer wasted visits, faster clearing, fewer release events, an evidence log for maintenance contracts - are prospective until measured. And they can apply to any boom in any Indian river or coastal city.
We are not asking you to believe StarDust works. We are asking to build the test that shows whether it does. Thank you.
BUFFER: About 50 seconds remain of the 10 minutes. Do not add new claims.`,
A1: `Backup for "how exactly is it wired / calibrated?". Echo pin of 5 V probes must not go directly into ESP32 3.3 V GPIO. Load cell is calibrated through the actual fixture, in newtons. Worked example is illustrative only.`,
A2: `Backup for "is your experiment valid?". 60 runs is a plan. If time allows only a subset, report the exact subset. Tabletop rig does not reproduce monsoon hydraulics without scaling analysis.`,
A3: `Backup for cost and business questions. Never call ₹9,950 a field price. No measured savings exist.`,
A4: `Backup for "what are the risks?". Field load path is a structural decision requiring rated components and engineering review.`,
A5: `Full references. ScienceDirect paper: abstract only. FPJ article does not list the six rivers by name; the 8-site list comes from Oct 2022 reporting.`,
};

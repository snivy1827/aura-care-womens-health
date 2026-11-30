# AI for Medicine 2026 — submission copy

Prepared 2026-11-30, Asia/Taipei. Formal submission was completed and verified on 2026-11-30; see [submission checks](MEDICINE-SUBMISSION.md). Canonical submission copy for this independent repository; earlier event documents describe the earlier release.

## Project name

AURA Care Medicine

## Elevator pitch

Employee-led hospital support with inspectable evidence: compare public ECG interval calculations, test bilingual resource navigation, and keep personal records under your control.

## Try it out

https://snivy1827.github.io/aura-care-medicine/?lang=en#evaluation

## Repository

https://github.com/snivy1827/aura-care-medicine

## Problem and who has it

Hospital employees may want help with sleep, workload, relationships or family responsibilities without turning each concern into an employer-visible report. A resource may exist while its name, access conditions or confidentiality boundaries are unclear.

AURA Care Medicine explores a voluntary doorway from personal observations to reviewed hospital resources. Staff choose when to use it and what to retain or delete. The hospital supplies its resource directory; this static demo does not send an employee diary or query to managers. Whether the approach improves trust or service access remains an untested product hypothesis.

## Method and working features

The React/TypeScript app combines fictional hospital directories, source-labelled service conditions, local bilingual resource-topic routing and employee-controlled records. Personal data starts in page memory; optional local retention is passphrase-encrypted. No real hospital, identity system, appointment or referral is connected.

The inherited measurement tools include a three-minute PVT-B-inspired attention task, experimental camera pulse and ECG/PPG interval import. Camera pulse does not produce HRV. ECG HRV and PPG PRV remain separate; quality, recording duration and provenance constrain personal comparisons. These tools are not validated screening instruments.

This event release adds an evidence page a judge can inspect without an account, a camera or installation. Choose a published ECG annotation window and recompute the app's actual interval function in the browser. The reference and fresh result are shown together. A second view compares the unchanged local Naive Bayes model with fixed keyword and majority baselines, exposes failures and reruns individual fictional cases. External evaluation inputs never enter personal records.

## Evaluation

The protocol and text cases were versioned before executing the new evaluation. Model/measurement code is unchanged from the inherited release; source/input hashes and per-case outputs are included. No model or threshold was tuned after reading the new results.

**External ECG interval calculation agreement.** We used all 54 recordings in the PhysioNet Normal Sinus Rhythm RR Interval Database v1.0.0. Three prespecified five-minute windows per record start at 5, 60 and 360 minutes. All 162 planned windows were evaluated; none was omitted. Original file SHA-256 values matched the publisher's manifest.

Consecutive beat annotations were converted at 128 Hz. Non-N endpoints and the inherited interval bounds define excluded intervals. NeuroKit2 0.3.0 receives the same retained intervals and original timestamps, avoiding artificial adjacency across exclusions. Across 162 windows, mean-rate and RMSSD differences were zero at stored precision; sample SDNN maximum absolute difference was 1.85e-13 ms. The current software quality rule accepts 152/162 windows; all ten failures remain in the report.

This is software arithmetic agreement on external annotated ECG inputs. It does not validate peak detection, the artifact policy, camera capture, PPG performance, fatigue detection, mental-health diagnosis or a clinical outcome. Multiple windows per recording are not independent people, and this dataset has no employee or mental-health labels.

**Resource-topic routing.** The frozen Naive Bayes model was compared with fixed keywords and a majority prior on 60 balanced single-topic synthetic cases, half English and half Chinese. Exact topic results, counting abstentions as misses, were 46/60 (76.7%), 47/60 (78.3%) and 12/60 (20.0%), respectively. Macro-F1 was 0.854, 0.874 and 0.067. Naive Bayes covered 47/60 cases with one wrong automatic route. Chinese results were 29/30; English 17/30. The keyword baseline performed better overall; we do not claim ML superiority.

Forty additional cases probe mixed requests, negation, unrelated inputs and safety wording. The simple safety rule flagged six affirmative cases and all four negated/quoted cases. Negation and mixed needs remain limitations; this is not emergency-detection sensitivity/specificity.

The text cases were created after development with the same implementation-aware coding assistant, were not used to fit the frozen model, and have no exact normalized overlap with training/development examples. They are not independent, blinded, staff-authored or prospective clinical hold-out data. Both favorable and unfavorable results are public.

**Reproducibility.** `npm ci` then `npm run check` imports the app functions and checks the published evaluation and deployable snapshots. A separate Python script downloads checksum-verified original annotations and regenerates NeuroKit2 references from pinned dependencies. `python evaluation/prepare_reference.py --check` compares every published interval and metric without overwriting the results. Protocol, environment, hashes, source data notice and per-case JSON: https://github.com/snivy1827/aura-care-medicine/blob/main/evaluation/REPORT.md

## Who benefits, and who could be harmed

Potential beneficiaries are employees voluntarily exploring support options and occupational-health teams maintaining reviewed resources. No staff adoption, improved health or saved clinical time has been measured.

Wrong routing could delay suitable help; ambiguous and negated language can be misread; an outdated directory could suggest an unavailable service; safety-word false flags can alarm users. Manual browsing, visible sources and explicit limits provide alternatives without establishing safety. The app must not determine diagnosis, fitness for duty, discipline or employment outcomes. No person monitors it and no emergency response is promised.

Public research intervals are separate from the fictional staff examples and from personal records. Local encryption cannot protect an unlocked page, compromised device or malicious same-origin code. Real institutional sharing would need explicit consent, reviewed access controls, retention policy and independent security review. No hospital SSO or approved live connector is configured.

## Limitations

Reference agreement is expected for standard calculations on identically filtered inputs; it is a useful reproducibility check, not an original diagnostic discovery. The artifact-selection policy is not independently adjudicated. The reference produced a degrees-of-freedom warning in some broader time-domain calculations; all three reported reference metrics were finite. The language benchmark has authoring and representativeness bias, and exposes a large language gap. Camera and browser timing still need synchronized reference-device evaluation. There is no clinical or staff usability study.

## What I would do with another month

Arrange independent text authoring/annotation and a prespecified new evaluation split, then evaluate any revised model on that new set. Conduct consented fictional-scenario usability tests, measuring whether users can find a suitable resource and understand data visibility. Compare camera pulse and attention timing with synchronized reference devices. Work with a prospective institution on directory review, consent, retention, accessibility and connector governance before any real-data pilot.

## Existing work, attribution and AI disclosure

This solo release continues a team-owned MIT-licensed React/TypeScript/Vite foundation and AURA Care with permission. Original copyright, license and Git history are retained. The staff workflow, experimental measurement functions, resource classifier and data controls predate this event iteration. This iteration adds the external-data/reference pipeline, prespecified evaluation, baseline/challenge analysis, interactive evidence page, reproducibility checks and event-specific documentation.

Data: Phyllis Stein, Normal Sinus Rhythm RR Interval Database, PhysioNet v1.0.0, DOI 10.13026/C2S881, ODC-By 1.0; dataset contributors include Phyllis Stein and Rochelle Goldsmith. Reference software: NeuroKit2 0.3.0 and WFDB Python 5.8.0, MIT. The software MIT license does not replace research data terms. Full citations and source links are retained in evaluation/DATA-NOTICE.md.

OpenAI Codex assisted code, analysis, synthetic-case authoring, tests and documentation under my direction. The integrated AI is a local multinomial Naive Bayes resource-topic classifier; signal processing is deterministic. I remain responsible for reviewing and explaining the work. First-person contribution/learning statements should reflect what I can personally explain.

## Built with

React; TypeScript; Vite; Node.js; Python; NeuroKit2; WFDB; PhysioNet; Naive Bayes; Web Crypto API; GitHub Pages; OpenAI Codex.

## Submission operator notes

- Registered: confirmed by participant on 2026-11-30. Registration is not formal project submission.
- Deadline: 2026-12-05 12:45 Asia/Taipei (2026-12-04 23:45 EST), verified against https://ai-for-medicine.devpost.com/rules .
- Video completed and published: https://youtu.be/2_DRaJ7w2JY (unlisted, approximately 3:49, English, 1080p). Actual Medicine-site recording, English synthetic narration and captions. Input → process → result is visible in the first 60 seconds.
- Submitted project: https://devpost.com/software/aura-care-medicine . It includes the video, source/demo links, two captioned screenshots, complete evaluation, harms, limitations and attribution. On 2026-11-30 the user explicitly confirmed acceptance of the Official Rules and Devpost Terms at the final step. Submission produced **Project submitted!**; a fresh competition management view showed **SUBMITTED**.
- Keep the existing STEM2Connect entry separate; do not attach this new competition to the same editable software page.
- Formal entry status was verified on the authenticated competition management page, not inferred from the existence of the public project. [Verification record](MEDICINE-SUBMISSION.md). Submission does not establish eligibility approval, judging outcome or an award.

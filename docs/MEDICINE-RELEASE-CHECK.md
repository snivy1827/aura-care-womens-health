# Medicine release checks — 2026-11-30

This release was prepared and formally submitted to AI for Medicine. The preparation checks below are historical; final submission was verified separately on 2026-11-30, as recorded in [MEDICINE-SUBMISSION.md](MEDICINE-SUBMISSION.md).

## Automated verification

- 89 Node software tests passed before publication, including authentication/storage tests inherited from the codebase and the new evaluation metric checks. Passing those tests does not mean the separate account backend is connected to this static site.
- TypeScript and the GitHub Pages production build passed.
- `node evaluation/run.mjs --check` reproduced the committed metrics and public evaluation inputs.
- Python reference regeneration with the pinned environment verified all 162 interval arrays and reference metrics against the published snapshot.
- GitHub Actions checks and Pages deployment passed for the evaluated release.

## Public-site interaction in Chrome

On the published Medicine site, using its guest memory mode:

- Selected `nsr001-005min` and clicked **Recompute from public intervals**. The new browser row matched the displayed reference: 94.250 bpm, sample SDNN 55.842 ms, RMSSD 19.007 ms.
- Selected `nsr024-005min`, which is labelled **insufficient**. Its 346 retained intervals, 137 rejected intervals and 298.5-second span remained visible. Recomputed 69.133 bpm, sample SDNN 95.067 ms and RMSSD 59.477 ms, matching the displayed reference. A failed quality window was not hidden.
- Opened **Resource routing**. The published Naive Bayes, keyword and majority comparison was visible, including the model's lower score than keywords. Clicked **Run now** for `routing-001`; the page showed **Live result: sleep**.
- Opened **Limits & potential harms** and verified the beneficiaries, harm scenarios, missing clinical validation, local-storage limitations and next-month plan were visible.

These checks establish the specific desktop interactions observed. They do not establish device-wide camera performance, mobile usability, hospital deployment readiness or clinical validity.

## Video and Devpost preparation

- A new Medicine-specific video was recorded from this release's actual public site using an isolated OBS Browser Source. No microphone or desktop capture was used.
- The final MP4 is 1920×1080, 228.856 seconds, with English synthetic narration and burned-in captions. Full-file decoding completed without errors. The published YouTube player offered 1080p HD and visibly played the correct release with audio.
- YouTube confirmed **Video published**, using **Unlisted** visibility: https://youtu.be/2_DRaJ7w2JY . Copyright checks reported no issue at publication; that is not a guarantee about future platform decisions.
- The Devpost project https://devpost.com/software/aura-care-medicine contains the new title/pitch, cover, full written story, evaluation, harms, limitations, attribution, technology tags, independent demo/repository URLs, two captioned screenshots and the new embedded video.
- At the initial preparation checkpoint, the project was read back in preview and the finalization view showed **DRAFT · 3/4 steps done**. The rules/terms checkbox was left unchecked then. This checkpoint was superseded by the user's later explicit final-submission authorization and the successful submission below.

Formal submission was completed after action-time confirmation of the rules/terms. Devpost displayed **Project submitted!**, the public project listed AI for Medicine under **SUBMITTED TO**, and a fresh competition management page showed **SUBMITTED** beside **AURA Care Medicine**. Verified 2026-11-30, 11:05 Asia/Taipei. The previous event's video was not reused as this release's demonstration.

# Medicine release checks — 2026-11-30

This release is preparation for AI for Medicine; this file does not certify a Devpost submission or a new video publication.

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

## Remaining submission work

A new competition-specific demonstration video and the actual Devpost submission must be completed and verified separately. The previous event's video demonstrates the earlier release and must not be described as showing this evaluation interface.

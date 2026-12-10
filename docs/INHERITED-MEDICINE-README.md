# AURA Care Medicine

**Employee-led support. Evidence you can inspect.**

A bilingual hospital staff support prototype with voluntary local data controls, explainable resource navigation, experimental measurement tools and a reproducible evaluation. Built for **AI for Medicine 2026**.

**[Open the evaluation demo](https://snivy1827.github.io/aura-care-medicine/?lang=en#evaluation)** · [Full evaluation report](evaluation/REPORT.md) · [繁體中文](README.zh-TW.md) · [Judge walkthrough](docs/MEDICINE-JUDGES.md) · [Submission copy](docs/DEVPOST-MEDICINE.md)

**[Watch the Medicine demonstration — 3:49, English, 1080p](https://youtu.be/2_DRaJ7w2JY)** · [Video chapters and production notes](docs/MEDICINE-DEMO.md) · [Submitted Devpost project](https://devpost.com/software/aura-care-medicine)

Formal AI for Medicine entry status was read back as **SUBMITTED** on 2026-11-30. [Submission verification](docs/MEDICINE-SUBMISSION.md).

[![AURA Care Medicine: employee choice and inspectable evidence](docs/media/medicine-cover.png)](https://youtu.be/2_DRaJ7w2JY)

## Start with an inspectable result

1. Open the demo's **Evaluation & evidence** page. Choose an external ECG annotation window and press **Recompute from public intervals**. The page imports the same interval function used by the measurement tools and compares its output with the published NeuroKit2 reference. Nothing is saved to personal records.
2. Open **Resource routing**. Compare the frozen Naive Bayes model with a fixed keyword baseline and majority prior. Inspect a failed or negated case and run it again in the browser.
3. Explore **Find support** with a fictional need, then the selected fictional hospital's sources and service conditions. Manual browsing stays available. A booking is simulated; no referral is sent.
4. Personal check-ins default to memory only. **Data & privacy** offers optional passphrase-encrypted local retention, deletion and backup/restore. This release uses its own storage namespace and has no hosted personal-data account backend.

## Evaluation, including the unfavorable results

| Experiment | Observed result | What it does not prove |
| --- | --- | --- |
| External ECG interval arithmetic: all 54 NSR2DB recordings, three predefined windows each | 162/162 windows compared; mean-rate/RMSSD difference zero at stored precision; SDNN maximum absolute difference < 1e-9 ms against NeuroKit2 | Camera accuracy, artifact-policy validity, fatigue or mental-health screening |
| Current interval quality rule | 152/162 windows meet the rule; all failures are published | Clinical usability or validated screening thresholds |
| 60 balanced synthetic single-topic resource queries | Naive Bayes 46/60 (76.7%); keywords 47/60 (78.3%); majority 12/60 (20.0%) | Real staff performance or superiority of ML |
| Language breakdown for the frozen model | Chinese 29/30; English 17/30 | Population fairness or broad bilingual generalization |
| 40 additional mixed/negated/unrelated/safety probes | All cases and outputs published; all four negated/quoted safety cases trigger the simple safety rule | Reliable crisis detection or emergency-response coverage |

The reference uses the same retained intervals and original timestamps. Agreement checks the calculation, not independently adjudicated artifact removal. The text cases were created **after development by the implementation-aware coding assistant**, were not used to fit the model, and have no exact normalized overlap with its training/development cases. They are not independent staff-authored or prospective clinical hold-out data. No model or threshold was tuned after the new evaluation. [Frozen protocol](evaluation/PROTOCOL.md) · [Per-case outputs and hashes](evaluation/results.json).

## Problem, choice and potential harm

Staff may want support without disclosing every concern to their employer. AURA Care lets people explore signals and reviewed resource options voluntarily, at home or during a suitable break. Active attention/pulse tests still take time. Hospitals can replace a validated resource-directory configuration; they do not receive a personal diary through this static demo.

Wrong routing may delay suitable help. Negated or mixed requests can be misread, and the safety keyword rule can alarm users unnecessarily. Manual browsing and visible sources mitigate some interface risks; they do not establish safety. No diagnosis, live monitoring, clinical benefit or fitness-for-duty decision is supported. No real institution, appointment, SSO or hospital database is connected. Local encryption cannot protect an unlocked page, compromised device or malicious same-origin code. [Who benefits, and who could be harmed](evaluation/REPORT.md#who-benefits-and-who-could-be-harmed).

Personal examples, institutions and resources are fictional. **The separate evaluation intervals come from a real public de-identified research dataset**, attributed under ODC-By 1.0; they are not employee records, app training data or personal measurements. They never enter the synthetic account backend. [Data provenance and license](evaluation/DATA-NOTICE.md).

## Run and reproduce

Node.js **24+**, npm; no model API key, paid service, login or camera permission is required to inspect the evaluation.

```sh
npm ci
npm run check
npm run dev
```

`npm run check` runs TypeScript, software tests and exact reproduction of the checked-in evaluation. To inspect it separately:

```sh
npm run evaluate:check
```

Python is optional for **independent reference regeneration**. Install the pinned environment and run the checksum-verifying PhysioNet/NeuroKit2 reference script:

```sh
python -m venv .venv
# Activate your virtual environment, then:
python -m pip install -r evaluation/requirements-lock.txt
python evaluation/prepare_reference.py --check
```

This path downloads about 11 MB of public annotation/header files and checks all published reference metrics without overwriting them. [Detailed protocol, environment and reproduction steps](evaluation/REPORT.md).

## Working features and next validation

The inherited measurement build contains a three-minute PVT-B-inspired attention task, a separate practice, experimental 60-second camera pulse, ECG/PPG interval import and six contextual relationship views. Quality/provenance rules exclude practice, synthetic examples and unsuitable recordings from personal comparisons. Camera acquisition and browser timing have not been externally validated. ECG HRV and PPG PRV are kept separate. Public ECG evaluation does not validate PPG.

With another month: independently authored/annotated language cases, consented fictional-scenario usability tests, synchronized reference-device comparison, and institution-reviewed data governance. No staff pilot or independent security review has been completed.

## Repository and deployment

This is an independent continuation of [AURA Care](https://github.com/snivy1827/aura-care), preserving its MIT notices and history. This event iteration adds the frozen evaluation protocol, external dataset/reference pipeline, baseline/challenge analysis, interactive evidence page, reproducibility checks and event-specific documentation. Earlier account deployments and event materials are historical context, not this demo's backend or evidence of clinical validation.

GitHub Actions checks the code and evaluation before publishing this repository's static site. `GITHUB_PAGES=true npm run build` uses `/aura-care-medicine/`; ordinary Vite builds use `/`. No changes to the earlier competition's repo/deployment are needed.

**AI disclosure:** OpenAI Codex assisted implementation, analysis, synthetic-case authoring, tests and documentation under the participant's direction. Integrated AI is the disclosed local Naive Bayes resource-topic classifier; signal calculations are deterministic. The participant remains responsible for reviewing the work and explaining the method.

## Credits

Code: MIT, copyright (c) 2026 RK-group-coder; original notices retained. External data: Phyllis Stein, *Normal Sinus Rhythm RR Interval Database*, PhysioNet v1.0.0, [DOI 10.13026/C2S881](https://doi.org/10.13026/C2S881), **ODC-By 1.0**; see [data notice](evaluation/DATA-NOTICE.md). Reference: NeuroKit2 0.3.0 and WFDB Python 5.8.0, both MIT. Research data terms are separate from the software license.

[AI for Medicine rules](https://ai-for-medicine.devpost.com/rules) · [Evaluation report](evaluation/REPORT.md)

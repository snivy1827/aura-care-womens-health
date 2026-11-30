# AURA Care Medicine — evaluation protocol v1

Frozen before executing the new evaluation, 2026-11-30 (Asia/Taipei). No clinical inference or human-subject study is planned. Model and measurement source hashes, dataset hashes, environment versions and per-case outputs are recorded by the scripts.

## Defined tasks

1. Route a fictional English/Traditional Chinese staff request to one of five support-resource topics, or leave manual browsing available. Compare the unchanged inherited Naive Bayes classifier with a fixed keyword baseline and majority-class baseline.
2. Compute mean rate, sample SDNN and RMSSD from annotated public ECG beat intervals. Compare the unchanged TypeScript pipeline with NeuroKit2 0.3.0 time-domain calculations on the same retained intervals/timestamps. This tests arithmetic agreement, not camera accuracy, peak detection, mental-health screening, device equivalence or clinical efficacy.

## Text protocol

The existing 120 training examples and 30 development cases are excluded by normalized exact matching. `routing-cases.json` is a **post-development synthetic challenge set**, created with the same coding assistant after inspecting the implementation. It was not used to fit the inherited model. It is NOT an independent, blinded, staff-authored or representative clinical test set. Do not call it external clinical validation or an untouched prospective hold-out. No model/threshold tuning follows this run.

Primary stratum: 60 single-topic cases, 12 per class, six per language. Report exact topic accuracy (abstentions count as incorrect), five-class macro-F1, coverage, correct/covered precision, wrong automatic routes, and per-language results. Majority prior ties resolve to the first training topic (`sleep`), with no test-informed fitting. Keyword rules are fixed in `baselines.mjs` before execution.

Challenge strata: mixed needs, negated cues, unrelated requests and explicit/negated safety wording. Report routing and safety-rule behavior separately. No calibrated probabilities, disease sensitivity, emergency coverage or human benefit claims. A topic route is not a referral. Any confidence intervals, if shown, describe only this finite synthetic sample and do not repair its provenance limitations.

## RR protocol

Dataset: PhysioNet Normal Sinus Rhythm RR Interval Database v1.0.0, DOI 10.13026/C2S881, 54 long-term annotated ECG recordings, 128 Hz. Use every record in its published RECORDS file. Three prespecified non-overlapping five-minute windows per record start at 5, 60 and 360 minutes after recording start. No choice of windows based on results. Publish omitted windows and reasons; never silently substitute successful ones.

Inputs: consecutive annotated **beat** pairs whose two beat locations are within the window. Exclude non-beat annotation markers from the beat sequence. Flag an interval when either adjacent beat is not labelled N; additionally apply the inherited 300–2000 ms bounds. No interpolation or correction of retained values. RMSSD only uses originally adjacent accepted intervals, never bridges a rejected interval. The reference receives accepted RRI values and their original ending times. Report raw duration, retained count, rejected percentage and quality eligibility for every window, including rejected windows.

Report matched-window MAE, maximum absolute error, signed difference, and number of comparisons for mean rate (bpm), SDNN (ms), RMSSD (ms), plus usable-window coverage. NeuroKit2 agreement is numerical agreement with a software reference, **not a physiological gold standard**. Multiple windows from one recording are not independent participants. No staff, fatigue, mood, diagnosis or outcome labels are available. Do not import these public evaluation records into the synthetic-account backend or represent them as a user's measurements.

## Reproducibility and failure policy

Lock Python dependencies, verify original file SHA-256 against the published checksums, record input/source hashes, retain input and per-case outputs. Reference generation is separate Python code; the evaluated app functions are imported directly by Node. Fail if manifests or numerical tolerances disagree. Source and benchmark changes require a new protocol version and explicit result labels, not overwritten favorable numbers.

No recordings of the participant or other identifiable people are made. The source data are public de-identified research data under ODC-By 1.0, with attribution and source links retained. No contact with patients, staff or institutions is authorized by this protocol.

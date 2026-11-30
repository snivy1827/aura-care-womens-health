# AURA Care Medicine — three-minute judge walkthrough

**[Open the independent evaluation demo](https://snivy1827.github.io/aura-care-medicine/?lang=en#evaluation)** · [Evaluation and reproduction](../evaluation/REPORT.md) · [Source](https://github.com/snivy1827/aura-care-medicine)

No installation, account, paid API, camera permission or personal health information is needed for the steps below.

1. **External interval comparison.** Inspect the 54-record/162-window summary. Select `nsr001-005min`, then **Recompute from public intervals**. The current browser imports the app's actual interval function and computes mean rate, sample SDNN and RMSSD from the public research intervals. Compare its row with the checked-in NeuroKit2 reference. This does not save a personal measurement.
2. Select **`nsr024-005min`**, a window failing the current software quality rule. Its rejection count and computation remain visible. Excluding a record from personal analysis does not erase it from the evaluation. Software agreement does not validate the artifact policy or make the interval a mental-health label.
3. **Resource routing.** Compare the frozen Naive Bayes model, fixed keywords and majority prior on 60 balanced synthetic queries. The keyword baseline wins narrowly. Inspect `routing-035`, an English error, and press **Run now**. Try the **negated**, **mixed** and **safety** strata. All cases and outputs can be downloaded; the synthetic, implementation-aware authoring limitation is explicit.
4. **Limits & potential harms.** Review who could benefit and who could be harmed by wrong routes, negation/safety errors, data exposure or inappropriate employment use. No clinical outcome is claimed.
5. Optional workflow: **Find support** → fictional sleep query → inspect the fictional hospital's source/access conditions. Booking is simulated. **Data & privacy** defaults to page memory, with optional encrypted local retention. The static Medicine demo does not use the separate prior-event account backend.

## What this evidence supports

It supports reproducibility, software arithmetic agreement on external public annotated ECG intervals, and a bounded description of current resource-routing behavior. It does not support clinical sensitivity, fatigue detection, mental-health screening, camera validation, usability outcomes or a live hospital integration.

Reference regeneration uses Python 3.12, pinned NeuroKit2/WFDB dependencies and checksum-verified PhysioNet annotations. Node-only reproduction uses the checked-in references and imports the unchanged app functions. Run `npm ci && npm run check`; see the report for the optional independent Python regeneration.

Data: Phyllis Stein/PhysioNet NSR2DB v1.0.0, DOI 10.13026/C2S881, ODC-By 1.0. [Full credit and license boundary](../evaluation/DATA-NOTICE.md).

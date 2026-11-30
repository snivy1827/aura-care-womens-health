# Data and reference attribution

`data/nsr2db-windows.json` contains **derived public ECG annotation intervals**, not synthetic staff records. It is separate from application user storage and must never be presented as a staff member's personal measurement. No hospital, fatigue or mental-health label is supplied by this dataset.

Source: Phyllis Stein, *Normal Sinus Rhythm RR Interval Database*, PhysioNet v1.0.0 (2003), DOI [10.13026/C2S881](https://doi.org/10.13026/C2S881). Contributors include Phyllis Stein and Rochelle Goldsmith. [Dataset and citation](https://physionet.org/content/nsr2db/1.0.0/).

The source database is available under the [Open Data Commons Attribution License v1.0](https://physionet.org/content/nsr2db/view-license/1.0.0/). This extracted database is derived from that source, with interval conversion, fixed-window selection and explicit artifact marking described in PROTOCOL.md. Preserve this attribution and license notice when redistributing it. The app's MIT license does not replace the data license. Full annotation downloads are cached locally and excluded from Git; source checksums and the rerun script are included.

Reference software: [NeuroKit2](https://neuropsychology.github.io/NeuroKit/) 0.3.0 (MIT), `hrv_time`, with direct RRI and original end timestamps; [WFDB Python](https://github.com/MIT-LCP/wfdb-python) 5.8.0 (MIT) reads the published annotations. Cite Makowski et al. (2021), *NeuroKit2: A Python toolbox for neurophysiological signal processing*, Behavior Research Methods, DOI [10.3758/s13428-020-01516-y](https://doi.org/10.3758/s13428-020-01516-y).

The routing challenge set is fictional, created with OpenAI Codex after inspecting the inherited implementation. It is not patient/staff data, independent annotation, a clinical evaluation, or a hidden dataset. The primary and challenge strata and authoring limitations are disclosed with all results.

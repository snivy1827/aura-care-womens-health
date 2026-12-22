# AURA Care Women’s Health

A bilingual extension of **AURA Care Medicine**: optional care workload, rest and women's health context, descriptive personal patterns and source-labelled support. Existing measurement tools and reproducible evaluation remain available.

**GitHub Pages edition, 2026-12-10. [Open in English](https://snivy1827.github.io/aura-care-womens-health/?lang=en#caregiver) · [繁體中文](https://snivy1827.github.io/aura-care-womens-health/?lang=zh#caregiver). The [Devpost project](https://devpost.com/software/aura-care-women-s-health) is listed as submitted to InnovateHER Hackathon: Girls Who Code, verified on 2026-12-22. This updates submission status only; organizer eligibility and judging decisions remain separate.**

[繁體中文](README.zh-TW.md) · [English quick start](docs/WOMENS-HEALTH-GUIDE.md) · [完整中文說明](docs/LOCAL-WOMEN-EDITION.zh-TW.md) · [Competition & language status](docs/COMPETITION-NOTES.md)

Node 24+: `npm ci`, `npm run dev -- --host 127.0.0.1 --port 4178`. Open <http://127.0.0.1:4178/?lang=en#caregiver>. Check with `npm run check`; build with `npm run build`.

This iteration adds six optional numeric fields, self-labelled health and shift context, six same-day comparisons, filters, charts/tables, separate fictional examples, explicit support choices, backup/import validation and context withdrawal including revisions. Zero remains distinct from missing. At most one latest record per day is eligible; skipped, synthetic and unconsented context is excluded. Seven varying paired days are required for an exploratory coefficient, not a significance, causality or clinical-validation claim.

Default storage is page memory, with opt-in encrypted local retention and separate storage keys. No hosted account backend is configured; the inherited synthetic-account policy rejects the new health-context fields. Context withdrawal preserves ratings and notes; delete complete records separately for health details in notes. Manage downloaded backups separately. Use fictional data in this prototype.

Based on Medicine commit `063ac3a7f45f4dbe2366fefc44605f7df8c6ac26`, preserving MIT notices and history. Original deployments are unchanged. This edition has its own repository: https://github.com/snivy1827/aura-care-womens-health . The Medicine foundation is retained in Git history and attribution. CI checks types, tests and reproducible evaluation, then builds and deploys the static site to GitHub Pages on main. Pull requests only verify and build.

The inherited ECG/routing evaluation does not validate this module. No staff pilot or clinical-effectiveness study was conducted. Existing routing limitations remain. AI assistance: OpenAI Codex supported implementation, synthetic fixtures, testing and documentation under participant direction.

[Historical Medicine README](docs/INHERITED-MEDICINE-README.md) · [External sources](docs/WOMEN-SOURCES.md) · [PhysioNet ODC-By data notice](evaluation/DATA-NOTICE.md)

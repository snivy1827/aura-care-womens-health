# AURA Care Women's Health — quick start

This bilingual prototype helps women balancing shift work and family care record optional context, inspect personal patterns and explore support resources. Anyone may select the fields relevant to them. Use fictional people and records when trying the demo.

## Run and choose a language

Node.js 24+: `npm ci`, then `npm run dev -- --host 127.0.0.1 --port 4178`.

Open [the public English website](https://snivy1827.github.io/aura-care-womens-health/?lang=en#caregiver) or [Traditional Chinese](https://snivy1827.github.io/aura-care-womens-health/?lang=zh#caregiver). The language switch preserves the current page. For local development, use `http://127.0.0.1:4178/?lang=en#caregiver`.

## Explore without entering data

Choose **Explore 14 fictional days** in the first-visit guide. This example is separate from personal records and is never saved. Select a comparison to see its purpose, input example, interpretation and axis definitions. **All six comparisons** provides an overview. The plot has a corresponding table for readable values.

The example contains postpartum / lactation / return-to-work labels only. Filtering for night shifts leaves seven dates; other health contexts have no matching example dates. The access-barrier comparison has a constant support rating in the fixture, so it has no coefficient despite having fourteen dates. These are deliberately created fixtures, not medical findings.

## What the six fields mean

| Comparison | Optional input | Purpose |
|---|---|---|
| Care hours × restorative sleep | Family care in the past 24 hours, 0–24 in half-hour steps. Exclude paid care work and do not double-count overlapping care. Example: 3 hours caring for a child plus 2 non-overlapping appointment hours = 5. | Explore whether more family-care time accompanies different sleep recovery ratings. |
| Rest hours × energy | Awake, self-directed rest in the past 24 hours, excluding sleep; 0–24 in half-hour steps. Example: half an hour = 0.5. | Explore energy on days with different opportunities for rest. |
| Care-related sleep interruptions × restorative sleep | Number of awakenings caused by family care during the latest sleep, 0–30 whole numbers. Example: three care-related awakenings = 3. | Explore interruptions alongside perceived recovery, without measuring their duration or total sleep time. |
| Discomfort impact × energy | Self-rated impact on daily activities, 0–4. Example: a fictional person judges the impact moderate and enters 2. | Explore energy alongside the impact of discomfort, without diagnosing its cause. |
| Coordination load × mood | Self-rated mental load of coordinating work and family responsibilities, 0–4. Example: very demanding arrangements may be rated 4 by that fictional person. | Explore mood alongside planning and coordination load, separately from active care hours. |
| Access barriers × feeling supported | Self-rated difficulty obtaining needed support, 0–4. Example: unsuitable service hours may feel clearly difficult and be rated 3. | Explore service access and perceived support; this is not a rating of help-seeking ability. |

The five original ratings use **1 = worse, 5 = better**. For the new 0–4 impact/difficulty items, use a personal sense of **0 none, 1 slight, 2 moderate, 3 noticeable, 4 a great deal**. The examples are not scoring thresholds. Unknown or unwanted answers may be left blank; zero is an explicit answer and is not the same as missing.

## Try the form

1. Choose **Try the form**. Complete all five original self-ratings.
2. Opt in to context and fill only the fields you choose. Shift, health-context labels and support needs are optional.
3. To see a prefilled fictional case, use **Woman shift caregiver example**. It fills the ratings and 5 / 0.5 / 3 / 2 / 4 / 3 context values, with night-shift and postpartum labels. Nothing is saved until you acknowledge the demo and press Save.
4. Prefilled examples remain synthetic when saved and are excluded from **My opt-in records**. To exercise manual entry, use **Clear form and start again**, then enter your own fictional case.
5. Check the storage mode above the form, acknowledge the demo and save. Refilling today updates that date rather than adding another paired day.

## Read the results

Each point pairs two answers from the same day for the selected hospital/persona. It does not represent a different participant. Only the latest eligible entry per date is included. Synthetic and unconsented context, and missing fields needed for that comparison, are excluded. Shift and self-labelled health filters restrict the eligible records again.

Pearson r is shown only with at least **seven distinct paired dates and variation on both axes**. Dates need not be consecutive. Positive values describe a tendency to move together; negative values describe opposite directions. Near zero means no clear linear relationship in these records, not proof of no relationship. A sign is not a good/bad score.

The seven-day threshold is a display rule, not statistical significance, a validated screening threshold or evidence of causation. These are custom ordinal self-ratings. No disease, hormone, pregnancy or fitness-for-duty inference is supported. Labels filter records and support resource navigation; they are not inferred by AI or physiology.

## Retain, remove or export

Guest mode keeps records in page memory only, so refresh/close loses them. **Data & privacy** offers opt-in passphrase-encrypted local retention, backup and restore. A forgotten passphrase cannot be recovered. Different editions use separate storage keys.

Structured context is backed up and deleted with its current check-in and revisions. **Remove all context for this persona** removes the structured fields, including revisions, but keeps the five ratings and free-text notes. Delete complete records separately for health details in notes, and manage downloaded backups separately.

Hospital insights use separate fictional statistics and do not read these labels. External official information links do not attach records, make appointments or send reports. No hosted personal-data account backend is configured for this edition.

## Inherited evidence and contribution

This edition extends [AURA Care Medicine](https://github.com/snivy1827/aura-care-medicine) at commit `063ac3a7f45f4dbe2366fefc44605f7df8c6ac26`, preserving its MIT notices and history. Its experimental measurements and frozen ECG/routing evaluation remain inspectable. Those evaluations do not validate the new caregiver module. No staff pilot, clinical-effectiveness study or new model training was conducted. Existing mixed-query, English-routing and safety-rule limitations remain.

OpenAI Codex assisted code, synthetic fixtures, tests and documentation under participant direction. PhysioNet-derived intervals retain their separate ODC-By 1.0 notice in [DATA-NOTICE.md](../evaluation/DATA-NOTICE.md). Historical competition documents and videos concern earlier releases, not a new Women's Health submission.

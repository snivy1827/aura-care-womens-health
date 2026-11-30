import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const r=JSON.parse(fs.readFileSync(path.join(root,'results.json'),'utf8'));
const pct=n=>(100*n).toFixed(1)+'%';
const names={naiveBayes:'Frozen Naive Bayes',keywords:'Fixed keyword baseline',majority:'Majority prior (sleep)'};
const table=Object.entries(r.routing.primary).map(([key,m])=>`| ${names[key]} | ${m.correct}/${m.n} (${pct(m.accuracy)}) | ${m.macroF1.toFixed(3)} | ${pct(m.coverage)} | ${m.wrongAutomatic} |`).join('\n');
const reference=Object.entries(r.rr.metrics).map(([key,m])=>`| ${key==='meanBpm'?'Mean rate (bpm)':key==='sdnnMs'?'Sample SDNN (ms)':'RMSSD (ms)'} | ${m.n} | ${m.mae.toExponential(3)} | ${m.maxAbsolute.toExponential(3)} |`).join('\n');
const langs=Object.entries(r.routing.byLanguage).flatMap(([name,groups])=>Object.entries(groups).map(([lang,m])=>`| ${names[name]} | ${lang} | ${m.correct}/${m.n} | ${pct(m.accuracy)} | ${pct(m.coverage)} |`)).join('\n');
const challenge=Object.entries(r.routing.challenge).flatMap(([name,groups])=>Object.entries(groups).map(([group,m])=>`| ${names[name]} | ${group} | ${m.abstained}/${m.n} | ${m.automaticRoutes}/${m.n} |`)).join('\n');
const failed=r.rrCases.filter(w=>w.quality!=='usable').map(w=>`| ${w.id} | ${w.rejected}/${w.total} | ${(100*w.rejectionFraction).toFixed(1)}% |`).join('\n');
const text=`# Evaluation report — AURA Care Medicine

As of ${r.asOf}. Protocol v1 was committed before evaluation execution. [Protocol](PROTOCOL.md) · [Per-case outputs](results.json) · [Input provenance and license](DATA-NOTICE.md).

## What was evaluated

Two narrow tasks: arithmetic agreement of the inherited TypeScript ECG interval calculations with NeuroKit2 on external public annotations; and five-topic support-resource routing compared with simple baselines. Neither task evaluates mental-health diagnosis, a clinical intervention, camera accuracy or employee benefit. No model, threshold or measurement algorithm was tuned after reading these results.

## External ECG interval comparison

All **${r.rr.records} recordings** in PhysioNet NSR2DB v1.0.0 were used. Three predefined five-minute windows begin at 5, 60 and 360 minutes. **${r.rr.evaluatedWindows}/${r.rr.plannedWindows} windows** were evaluated, with ${r.rr.omitted.length} omitted. Original annotation/header SHA-256 values matched the publisher's manifest. The derived input file and manifest are checked in.

Consecutive annotated beat pairs were converted at 128 Hz. An interval is flagged when either endpoint is not N; inherited 300–2000 ms bounds also apply. NeuroKit2 receives the same retained intervals and original ending timestamps. RMSSD never bridges rejected intervals. The reference therefore checks computation, **not the validity of our artifact-selection policy**. There is no R-peak detection in this experiment: the published annotations are the input.

| Metric | Matched windows | Mean absolute error | Maximum absolute error |
| --- | ---: | ---: | ---: |
${reference}

**${r.rr.usableWindows}/${r.rr.evaluatedWindows} (${pct(r.rr.usableWindows/r.rr.evaluatedWindows)})** meet the inherited software quality rule. The remaining windows are retained in the arithmetic comparison and disclosed below; their computed values are not evidence that they should enter personal relationship analysis. This quality label is not a clinical usability verdict. Nominal windows are 300 seconds, while the complete contained beat intervals span slightly less than 300 seconds.

| Window failing quality rule | Rejected / total | Rejected fraction |
| --- | ---: | ---: |
${failed}

NeuroKit2 emitted this warning during some broader time-domain calculations: ${r.rr.referenceWarnings.map(x=>'“'+x+'”').join('; ')}. All three reported reference metrics were finite in all matched windows. The dataset contains no staff, shift, fatigue, mood or diagnostic outcome labels. Windows within one recording are not independent participants. Near-zero error means agreement between implementations on the selected inputs, not perfect physiological measurement or validated psychology.

Reference environment: ${Object.entries(r.rr.environment).map(([k,v])=>k+' '+v).join('; ')}.

## Resource routing: primary synthetic stratum

60 single-topic cases, 12 per class and 30 per language. All 100 challenge cases are distinct from normalized exact training/development sentences. **They were authored with the implementation-aware coding assistant after model development.** They were not used to fit the frozen model, but they are not an independent/blinded/staff-authored test set. Do not present them as clinical validation or an untouched prospective hold-out. The old 30-case development score is not pooled with this evaluation.

| Method | Exact topic accuracy | Five-class macro-F1 | Coverage | Wrong automatic routes |
| --- | ---: | ---: | ---: | ---: |
${table}

Abstentions count as missed topics for exact accuracy and recall. Coverage is the fraction receiving a non-general route. Macro-F1 averages the five support-topic F1 scores; abstained inputs contribute false negatives. Selective precision for Naive Bayes is ${r.routing.primary.naiveBayes.correct}/${r.routing.primary.naiveBayes.covered} (${pct(r.routing.primary.naiveBayes.selectivePrecision)}), **not accuracy on all cases**. The keyword baseline performs slightly better overall. This evaluation does not establish that ML is needed or superior; manual resource browsing remains important.

### Language breakdown

| Method | Language | Correct / n | Accuracy | Coverage |
| --- | --- | ---: | ---: | ---: |
${langs}

The substantial language gap must remain visible. The balanced synthetic set does not estimate actual language prevalence or subgroup fairness in hospitals.

### Mixed, negated and unrelated inputs

| Method | Stratum | General/manual route | Automatic topic route |
| --- | --- | ---: | ---: |
${challenge}

The challenge labels intentionally request manual/general handling. These inputs expose limitations, including automatic routes on negated needs and mixed concerns. Per-case text and predictions are public. The explicit safety-word rule flagged ${r.routing.safety.explicitDetected}/${r.routing.safety.explicitPositive} affirmative examples **and ${r.routing.safety.falseFlags}/${r.routing.safety.negatedOrQuoted} negated/quoted examples**. This is a small rule probe, not evidence of emergency sensitivity or specificity. No live monitoring, diagnosis or urgent-response guarantee is provided.

## Who benefits, and who could be harmed?

Potential beneficiaries are employees voluntarily exploring reviewed support and occupational-health teams maintaining resource directories. Adoption and benefit have not been measured. Wrong routing can delay suitable help; incomplete sources can send people to unavailable services; negation/safety errors can alarm or misdirect users. Manual browsing, provenance labels and source conditions mitigate some interface risks without establishing safety. Use must not determine fitness for duty, performance, discipline or employment.

The new static deployment defaults to memory-only personal records, with optional passphrase-encrypted local retention and its own storage namespace. It sends no employee diary or query to a hospital. Local encryption cannot protect an unlocked browser, compromised device or same-origin malicious code. Public research intervals stay separate from personal records. No institutional SSO, genuine appointment, referral or approved hospital connector exists. The older synthetic-account server is a separate deployment and is not this site's personal-data backend.

## Reproduce without downloading research data

Requires Node.js 24+ and npm. Run from the repository root:

\x60\x60\x60sh
npm ci
npm run check
npm run evaluate:check
npm run dev
\x60\x60\x60

The check imports the app functions directly and compares every recomputed result, source/input hash and deployed report snapshot with the checked-in values. SHA-256 text hashes use UTF-8 without BOM and normalize CRLF to LF; original annotation hashes use raw bytes. No network/API key is required after npm installation. CI runs the same evaluation check before deployment.

## Independently regenerate the Python reference

Use Python 3.12 (original run: 3.12.10). Create a virtual environment and install evaluation/requirements-lock.txt. On Windows use .venv/Scripts/python.exe; on macOS/Linux use .venv/bin/python:

\x60\x60\x60sh
python -m venv .venv
# Activate the environment, then:
python -m pip install -r evaluation/requirements-lock.txt
python evaluation/prepare_reference.py --check
\x60\x60\x60

This downloads about 11 MB of public annotation/header data, verifies source checksums, regenerates all 162 references and checks each metric to absolute tolerance 1e-9 (relative 1e-12), leaving published files unchanged. Downloads are cached outside Git. Internet and package-registry access are required for this path. Missing data or failed checks are errors; the script does not silently substitute synthetic records.

To intentionally generate a new reference, omit --check, then run npm run evaluate and node evaluation/write-report.mjs. Review and version any changed environment, inputs or results; do not overwrite an unfavorable benchmark to imply independent improvement.

## With another month

Obtain consented fictional-scenario usability feedback; arrange independent text authoring/annotation and a prespecified evaluation split; evaluate any revised model on a genuinely new set; compare browser timing and camera pulse against synchronized reference devices; and review sharing consent, retention, accessibility and connector governance with a prospective institution. None of those activities has been completed or claimed here.
`;
fs.writeFileSync(path.join(root,'REPORT.md'),text);
console.log('Wrote evaluation/REPORT.md from evaluated results.');

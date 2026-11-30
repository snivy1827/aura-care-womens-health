"""Download checksum-verified public annotations and produce a separate Python reference.
No app code or routing outputs are used. See PROTOCOL.md before running.
"""
from pathlib import Path
import concurrent.futures
import hashlib
import importlib.metadata
import json
import platform
import math
import sys
import urllib.request
import warnings

import numpy as np
import neurokit2 as nk
import wfdb

ROOT = Path(__file__).resolve().parent
CACHE = ROOT / "downloads"
CACHE.mkdir(exist_ok=True)
(ROOT / "data").mkdir(exist_ok=True)
BASE = "https://physionet.org/files/nsr2db/1.0.0/"

def digest(raw):
    return hashlib.sha256(raw).hexdigest()

def fetch(name, expected=None):
    path = CACHE / name
    if path.exists() and (expected is None or digest(path.read_bytes()) == expected):
        raw = path.read_bytes()
    else:
        with urllib.request.urlopen(BASE + name, timeout=60) as response:
            raw = response.read()
        if expected and digest(raw) != expected:
            raise ValueError(f"Checksum mismatch: {name}")
        path.write_bytes(raw)
    if expected and digest(raw) != expected:
        raise ValueError(f"Checksum mismatch: {name}")
    return raw

checksums_raw = fetch("SHA256SUMS.txt")
checksums = {line.split()[1].lstrip("*"): line.split()[0] for line in checksums_raw.decode().splitlines() if line.strip()}
records_raw = fetch("RECORDS", checksums["RECORDS"])
records = records_raw.decode().split()
assert len(records) == 54 and len(set(records)) == 54
files = [(record + suffix) for record in records for suffix in [".hea", ".ecg"]]
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    list(pool.map(lambda name: fetch(name, checksums[name]), files))
print(f"Downloaded and verified {len(files)} annotation/header files", flush=True)

# WFDB beat annotation symbols; rhythm/state/noise markers are not beat locations.
BEATS = set(["N", "L", "R", "B", "A", "a", "J", "S", "V", "r", "F", "e", "j", "n", "E", "/", "f", "Q", "?"])
windows, omitted, symbols = [], [], {}
for record in records:
    header = wfdb.rdheader(str(CACHE / record))
    fs = float(header.fs)
    assert fs == 128, (record, fs)
    ann = wfdb.rdann(str(CACHE / record), "ecg")
    for symbol in ann.symbol:
        symbols[symbol] = symbols.get(symbol, 0) + 1
    beats = [(int(sample), symbol) for sample, symbol in zip(ann.sample, ann.symbol) if symbol in BEATS]
    samples = np.array([b[0] for b in beats], dtype=np.int64)
    for start_minute in [5, 60, 360]:
        start, end = start_minute * 60 * fs, (start_minute + 5) * 60 * fs
        selected = [(s, label) for s, label in beats if start <= s < end]
        ident = f"{record}-{start_minute:03d}min"
        if len(selected) < 3 or not len(samples) or samples[-1] < end:
            omitted.append({"id": ident, "reason": "insufficient recording/window coverage"})
            continue
        intervals = np.diff([p[0] for p in selected]).astype(float) * 1000 / fs
        # Preserve original interval timing; do not bridge removed abnormal beats.
        timestamps = np.array([p[0] / fs for p in selected[1:]], dtype=float)
        flagged = [i for i in range(len(intervals)) if selected[i][1] != "N" or selected[i + 1][1] != "N"]
        mask = np.array([i not in flagged and 300 <= value <= 2000 for i, value in enumerate(intervals)])
        retained, times = intervals[mask], timestamps[mask]
        if len(retained) < 2:
            omitted.append({"id": ident, "reason": "fewer than two accepted intervals"})
            continue
        with warnings.catch_warnings(record=True) as captured:
            warnings.simplefilter("always")
            ref = nk.hrv_time({"RRI": retained, "RRI_Time": times}, show=False)
        def number(key):
            value = float(ref[key].iloc[0])
            return value if np.isfinite(value) else None
        windows.append({
            "id": ident, "record": record, "startMinute": start_minute,
            "nominalWindowSeconds": 300, "samplingRateHz": fs,
            "intervalsMs": intervals.tolist(), "artifactIndices": flagged,
            "endTimesSeconds": timestamps.tolist(),
            "reference": {"meanBpm": 60000 / float(ref["HRV_MeanNN"].iloc[0]), "sdnnMs": number("HRV_SDNN"), "rmssdMs": number("HRV_RMSSD")},
            "referenceWarnings": sorted(set(str(w.message) for w in captured)),
        })

result = {
    "version": 1, "dataset": "PhysioNet Normal Sinus Rhythm RR Interval Database v1.0.0",
    "doi": "10.13026/C2S881", "source": "https://physionet.org/content/nsr2db/1.0.0/",
    "license": "ODC-By-1.0", "credit": "Phyllis Stein; PhysioNet; Rochelle Goldsmith (dataset contributor). See DATA-NOTICE.md.",
    "purpose": "External public ECG annotation arithmetic comparison, not staff/mental-health/camera validation. No training or threshold fitting.",
    "environment": {"python": platform.python_version(), **{p: importlib.metadata.version(p) for p in ["numpy", "pandas", "scipy", "neurokit2", "wfdb"]}},
    "sampling": {"recordings": len(records), "startsMinutes": [5, 60, 360], "nominalWindowSeconds": 300, "selection": "all published records; predefined windows; no performance selection"},
    "sourceManifest": {"RECORDS": digest(records_raw), "SHA256SUMS.txt": digest(checksums_raw), **{f: checksums[f] for f in files}},
    "annotationSymbols": symbols, "omitted": omitted, "windows": windows,
}
output = ROOT / "data" / "nsr2db-windows.json"
if "--check" in sys.argv:
    expected = json.loads(output.read_text(encoding="utf-8"))
    assert expected["sourceManifest"] == result["sourceManifest"]
    assert expected["omitted"] == result["omitted"]
    assert len(expected["windows"]) == len(windows)
    for actual, prior in zip(windows, expected["windows"]):
        for field in ["id", "intervalsMs", "artifactIndices", "endTimesSeconds"]:
            assert actual[field] == prior[field], (actual["id"], field)
        for metric in ["meanBpm", "sdnnMs", "rmssdMs"]:
            a, b = actual["reference"][metric], prior["reference"][metric]
            assert (a is None and b is None) or (a is not None and b is not None and math.isclose(a, b, abs_tol=1e-9, rel_tol=1e-12)), (actual["id"], metric, a, b)
    print("Reference regeneration matches every published interval and metric; existing files unchanged.", flush=True)
else:
    output.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n", encoding="utf-8")
print(json.dumps({"records": len(records), "windows": len(windows), "omitted": omitted, "outputSha256": digest(output.read_bytes()), "versions": result["environment"]}), flush=True)

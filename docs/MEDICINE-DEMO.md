# Medicine demonstration video

**[Watch on YouTube](https://youtu.be/2_DRaJ7w2JY)** — unlisted; viewers with the link can watch without being invited. English synthetic narration and visible captions, approximately 3:49, 1080p HD.

The first minute shows a published ECG annotation window being selected/recomputed with the application's actual interval function and compared with the committed NeuroKit2 reference. No account, camera permission or personal health input is required to repeat this on the [working demo](https://snivy1827.github.io/aura-care-medicine/?lang=en#evaluation).

| Time | Chapter |
| --- | --- |
| 0:00 | Employee choice and the care problem |
| 0:16 | Public input → computation → reference |
| 0:44 | Keep quality failures visible |
| 1:07 | Compare the AI with simple baselines |
| 1:42 | A private concern to a resource |
| 2:07 | Your data, your decision |
| 2:33 | More than a questionnaire |
| 2:55 | A starting point for hospitals |
| 3:17 | Limitations and next steps |

## Production and scope

Recorded from the actual Medicine site on 2026-11-30 with OBS Studio's isolated 1920×1080 Browser Source. No desktop, microphone, identifiable employee, patient or private hospital data was recorded. The video is edited into chapters; cropping and held frames provide reading time and do not manufacture outputs. English narration uses Microsoft Zira, with no cloned voice. FFmpeg handles cropping, chapter titles, caption rendering, audio normalization and encoding. OpenAI Codex assisted scripting, recording, editing and verification under the participant's direction.

This release's footage shows its local-memory/encrypted-local-storage options, not the earlier release's separate account backend. The video does not demonstrate an institutional database connection, clinical validation or a measured employee outcome.

[Narration transcript](MEDICINE-NARRATION.en.txt) · [Evaluation report](../evaluation/REPORT.md) · [Data credits](../evaluation/DATA-NOTICE.md)

## Verification

- Final file: H.264/AAC MP4, 1920×1080, 228.856 seconds, 8,252,775 bytes; full-file decode passed.
- SHA-256: `6a0c8c5f47390183afd5ad7135faaa2c4fc17feb9f82c810f44583a8dcba0fba`.
- YouTube visibly confirmed publication, unlisted visibility and no issue in its initial copyright check. Its player visibly played the correct video with audio and offered 1080p HD.
- Devpost embeds this video and displays the complete evaluation and attribution. Formal submission was completed and independently read back as **SUBMITTED** on the competition management page on 2026-11-30. [Submission verification](MEDICINE-SUBMISSION.md).

The channel requires phone verification for custom thumbnails. A system-generated thumbnail is used on YouTube; the custom cover is included in this repository and the Devpost project.

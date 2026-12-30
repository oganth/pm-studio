# PM Studio 4.0
PM interview preparation studio for Product Sense and Analytical Thinking. Self-contained HTML/CSS/JS, no external runtime dependency. All case material is original practice or paraphrased publicly reported themes; the rubric is self-assessment, not official Meta scoring.

## Build and validate
From this directory, run `python3 build.py`, then `node --check studio40.js`, `node test40.cjs`, and `node test-worker40.cjs`.
The generated `studio40.html` is identical at the existing root, v3.6 and install entrypoints. Use the same `upgrade-worker.js` in each scope. Existing manifests and their IDs remain unchanged.
The base HTML is the prior deployed v3.6 app. Never reorder existing lesson IDs, case indices, or the existing localStorage key `pmstudio-mastery-v2`. New features live in a v4 namespace. Backups include the previous data as well as new records.

## 4.0 release
- One next-lesson action; grouped remaining and completed foundations, 33 field examples, reading-size and section navigation controls.
- Streak and daily meaningful-action goal derived from completion/recall/case/mock activity, not opens. Legacy activity is preserved.
- 214 total cases (existing 202 unchanged), 42 complete worked interviews (existing 30 plus 12 new).
- Optional spaced recall; newly studied lessons scheduled after a day; legacy completions are never reassigned automatically.
- 45-minute mock room with persisted timer, optional whiteboard notes, follow-up and anchored rubric.
- Distinct foundation coverage, recall, transfer and rehearsal signals. Merge-only backup import.
- Online-first launches, bounded network fallback, independent cache per scope, no destructive cache or progress deletion. No guarantee of offline retention on any specific device.

## Recovery
Existing installations stay at their current URL/scope. The `launch.html` alias in each scope can be used when an older cache prevents the updated page from loading; use the same browser or installed app where the progress exists. Safari and an installed Home Screen web app may maintain separate storage. Do not delete the app or clear website data to update; export a backup first when possible.

# PM Studio 4.2
PM interview preparation studio for Product Sense and Analytical Thinking. Self-contained HTML/CSS/JS, no external runtime dependency. All case material is original practice or paraphrased publicly reported themes; the rubric is self-assessment, not official Meta scoring.

## Build and validate
From this directory, run `python3 build.py`, then `node --check studio42.js`, `node test42.cjs`, and `node test-worker42.cjs`.
The generated `studio42.html` is identical at the existing root, v3.6 and install entrypoints. Use the same `upgrade-worker.js` in each scope. Existing manifests and their IDs remain unchanged.
The base HTML is the prior deployed v3.6 app. Never reorder existing lesson IDs, case indices, or the existing localStorage key `pmstudio-mastery-v2`. New features live in a v4 namespace. Backups include the previous data as well as new records.

## 4.2 — Learn to explain
- 33 step-by-step foundation examples, each tied to the existing lesson prompt, with a spoken answer and interviewer pushback. Condensed variants are optional recaps.
- Specific spoken openings and next decisions for all 214 cases, 42 existing complete interviews preserved, and concrete comparisons in 18 labs.
- Progress recovery uses exact recorded lesson flags in existing backups and a same-origin coverage journal; manual batch restoration is clearly separated from assessment and streak credit. Existing IDs and storage key unchanged.
- `learn42.html` is a fresh entrypoint in all existing scopes. Export/merge a backup when moving between browser and installed app.
- Edit the three `*-coaching42.txt` files and run `python3 make-teaching42.py` to regenerate `coaching-data42.js` before building.

## 4.1 release — Field Notes design system
- Editorial light and dark themes with cream, ink, cobalt and amber; progress and completion colors have distinct meaning.
- One prominent continuation action, accessible coverage ring, weekly learning rhythm, secondary recall/practice actions, grouped unfinished lessons.
- Reader styles prioritize long-form text, contrast, legibility, section navigation and concrete lesson examples.
- Responsive layouts use two columns only when enough space is available; keyboard-safe bottom tabs and reduced motion behavior remain.
- All progress, course content, settings, case indices, manifests, storage keys and existing paths are retained. No external UI dependency or font fetch.
- The new `studio.html` alias in each existing scope can bypass older workers that intercepted only old entrypoint names; it still uses the same origin. An installed iOS app and Safari may store data separately.

Design references: [Impeccable](https://github.com/pbakaus/impeccable) (critique, hierarchy, distillation), [shadcn/ui](https://github.com/shadcn-ui/ui) and [Radix](https://github.com/radix-ui/primitives) (accessible consistent controls), [Tremor](https://github.com/tremorlabs/tremor) (readable dashboard hierarchy), [Magic UI](https://github.com/magicuidesign/magicui) (purposeful restrained motion), [Tabler](https://github.com/tabler/tabler-icons) (consistent icon approach), [Apple HIG Color](https://developer.apple.com/design/human-interface-guidelines/color/) and [Typography](https://developer.apple.com/design/human-interface-guidelines/typography). These are references, not imported dependencies.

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

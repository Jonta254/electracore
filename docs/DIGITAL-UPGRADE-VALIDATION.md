# Digital upgrade validation - 21 November 2026

## Visual discovery and study usability - 22 November 2026

Added `/learn/visuals`, a gallery/compact-list browser for the 45 existing guides. The default nine-card view spans all nine courses. Multiword/technical-synonym search, course filters, empty/reset states, progressive results and three suggested journeys link to the authoritative lesson anchors. The library is connected to course/lab discovery, global search, individual guides and the sitemap. Lightweight discovery metadata is checked against the drawing registry.

Study tools across 223 structured lessons now expose clearer flashcard semantics, current-card and example-step feedback, and explicit plain-text reflection download. They do not add scoring, storage or automatic completion. Scope: docs/VISUAL-DISCOVERY-2026-11-22.md.

Final lint, TypeScript and all 124 tests pass (tmp/discovery-final-checks.log). The final Webpack production build compiles and generates 323 pages (tmp/discovery-build.log). New tests check registry/index alignment, stable lesson anchors, all query terms, technical synonyms, course filtering, representative initial coverage and valid suggested journeys.

Production Chrome verifies gallery/list switching, all 45 cards, unique SVG IDs, synonym search, course filters, empty state/reset, nine journey links, direct lesson anchors and global-search navigation. Keyboard card expansion, newly revealed example feedback and downloaded reflection content pass. Course/lab discovery links and 320/768/1440px gallery/list fit pass, with no uncaught page errors (tmp/discovery-browser.log). Browser testing identified an ambiguous course-filter label; it was replaced by a separate explicit label before the final successful run. Hero and responsive screenshots were visually inspected: output/visual-library-preview.png and tmp/discovery-320.png, discovery-768.png, discovery-1440.png.

Preview: http://localhost:3194/learn/visuals. This is a verified local implementation, not a production deployment or comprehensive assistive-technology/content certification. Existing engineering references and professional-review status are unchanged.

## Guided lesson drawings - 22 November 2026

Added 45 original topic-specific guides: all 31 Electrical Fundamentals readings plus 14 selected readings across the other eight courses. The registry and 280-row coverage manifest agree; assessment IDs and the two optional experiment-preview statuses remain unchanged. Scope and source provenance: docs/LESSON-VISUALS-2026-11-22.md.

Lint, TypeScript and all 121 tests pass (tmp/lesson-visual-checks.log). The Webpack production build compiles and generates all 322 pages (tmp/lesson-visual-build.log). Added tests verify reading-only coverage, complete fundamentals coverage, captions/model boundaries, manifest agreement, RC landmarks, phase direction, oscilloscope scaling and series-loop voltage balance.

Production Chrome visits all 45 mapped routes and verifies one guide per lesson, suppression of duplicate legacy art, SVG presence, three working stages, disabled end controls, all text explanations and unchanged local progress while exploring. Checks pass at 320/768/1440px for no page overflow; enlarged figures scroll internally by keyboard. Downloaded handouts retain SVG and complete text, remove controls and reset enlarged widths. Print exposes the text equivalent. No uncaught page errors were observed. Evidence: tmp/lesson-visual-browser.log; responsive/topic screenshots in tmp/lesson-*.png; exported HTML and print PDF in tmp/visual-handout.html and tmp/lesson-visual-handout.pdf. This is targeted browser verification, not a full assistive-technology certification.

Sample circuit, capacitor-phase, RC and switching drawings were visually inspected. The 2.5 upgrade-plan PDF was rendered to six pages and visually inspected using tmp/pdf-review-2.5/contact.png. Preview: http://localhost:3194/learn/electrical-fundamentals/l33. Changes remain local; credentialed professional approval and production deployment have not been performed.

## Saved-work and usability polish - 22 November 2026

The latest pass adds explicit isolated saved experiments, saved-work discovery, current-versus-saved feedback, per-field ARIA-linked error guidance and negative-zero display cleanup. Scope/format: docs/POLISH-2026-11-22.md. Primary-reference retrieval dates remain unchanged.

Lint, TypeScript and 118 tests pass. The production build generates 322 pages. Final source checks/build: tmp/polish-complete-checks.log and tmp/polish-complete-build.log. New unit coverage includes checkpoint round trips, unknown entry retention, scoped deletion, legacy-data isolation, future/corrupt/model-version rejection, invalid saved fields, denied/quota storage and numeric formatting.

Production Chrome checks pass for field error associations, disabled invalid save, explicit save/reload/restore, preserved drawing mode/reflection, separate reset/delete, keyboard save, saved-work discovery, motor restored stopped/tripped, and unchanged legacy progress/history/notes. Unsupported/corrupt stores remain untouched, and denied/quota storage leaves the model usable without false save confirmation. Routes fit at 320/768/1440px; controls work under a 200% CSS-zoom reflow approximation. No uncaught page errors were observed. Evidence: tmp/polish-browser.log. This is not a full browser-zoom or assistive-technology audit.

Keyboard inspection also found that the original skip link bypassed navigation but left focus on BODY. The main-content container now has tabIndex=-1 so Enter transfers focus to it. Final focus behavior is recorded after the verified build. The skip link remains hidden until focused; the apparent overlay in some tall element screenshots was not a persistent page obstruction.

Final production verification passes: Enter on the focused skip link moves focus to main-content, Tab continues to All labs, and the skip link is hidden at rest. The 768px apparatus is full width with two-column numeric controls below. Explicit save/reload/restore, saved-hub discovery and mobile fit pass on the final build with no page errors. Evidence: tmp/polish-complete-browser.log. The completed build compiles, type-checks and generates all 322 pages; lint/types/118 tests pass. The preview remains at port 3194. The updated 2.4 plan was rendered and visually checked.

## Reference-backed equipment revision

The later realism revision adds Equipment illustration and Model diagram views to every lab, original generic apparatus art throughout the course discovery flow, source panels, component explanations and /labs/references. The existing CC0 analog-meter photo is correctly identified and attributed. New technical research and exact scope are in docs/VISUAL-RESEARCH-2026-11-21.md.

All 112 tests pass, including reference coverage for all nine labs. Production Chrome verifies all nine equipment drawings, unique SVG identifiers, readable component keys, primary-reference panels and state-preserving view toggles. Live resistor topology, switch indicator, contactor/overload, scope amplitude, meter REL, PV daily energy and lighting average follow the numerical model. Empty input pauses the drawing without NaN. The authentic analog photo loads and has a CC0 attribution link. The research library has ten primary-reference entries and nine illustration records. Source, lab, course and related lesson pages fit at 320px with no uncaught browser exceptions. Evidence: tmp/realism-tests.log and tmp/realism-browser.log.

Equipment, circuit and scope previews were visually inspected. The exact final lint/type/test run and production build are recorded in tmp/realism-exact-checks.log and tmp/realism-final-build.log. These checks do not establish professional engineering approval or full WCAG conformance. Retired generated context photos remain unused; no manufacturer artwork was copied.

## Full-platform rollout

The later full-platform update supersedes the earlier pilot-only coverage below. Lint and TypeScript pass; 111 tests pass; production Webpack builds all 321 pages. Evidence: tmp/platform-final-checks.log and tmp/platform-build.log. The 280-row manifest matches all course counts, IDs and source titles.

Production Chrome checks cover all nine lab routes and reference outputs: network mode and invalid inputs, switching, fault-current response, three-phase waveforms, square-law loss, solar energy, overload/clear/restart behavior, lead compensation and mean illuminance. Prediction and reasoning controls work. Source-based lesson concept reveal/navigation, progressive worked steps, reflection and focus mode pass; legacy ec-completed and ec-progress records survive interaction. Evidence: tmp/platform-browser.log.

At 320 CSS px, home, course catalogue, lab hub, calculators, designer, references, representative labs and a structured lesson have no horizontal overflow. Desktop/mobile hub, catalogue, workbench and study screenshots were reviewed. No uncaught browser exceptions were observed in that run. Model limits and review notices remain visible; this is not a full WCAG or credentialed engineering review.

The additional final check covers the state-linked series/parallel SVG, amplitude-sensitive waveform, study tools and lab links on one structured lesson in every course, global lab search, mobile menu and keyboard numeric controls. Evidence: tmp/platform-browser-final.log.

Final local preview: port 3192. Full scope and explicit exclusions: docs/PLATFORM-ROLLOUT.md. The previous production deployment is unchanged.

Story: open the existing Ohm's-law lesson, manipulate a bounded ideal DC experiment, inspect current/power and check a formative challenge while preserving existing lesson completion behavior.

## Passing evidence

- npm run lint: zero warnings/errors.
- npm run typecheck: passed.
- npm test: 105 tests passed, zero failures, including new DC/resistor models and 37-row manifest consistency tests. Log: tmp/pilot-expansion-checks.log.
- Expanded production Webpack build outside the restricted sandbox: passed; compiled in 21.9 seconds, type checked in 9.7 seconds and generated all 311 static pages. Log: tmp/pilot-expansion-build.log.
- Chrome mobile viewport 390x844: initial 12 V/100 ohms produces 120 mA; 600 ohms produces 20 mA and passes the challenge. Open switch produces zero current/power and fails the target challenge. Blank voltage disables checking. Reset restores 12 V/100 ohms/closed. Space activates the focused switch. No page-width overflow. No uncaught page errors.
- The neighboring l8 route does not show the l9 experiment. Course overview links retain stable dedicated lesson URLs.
- Pilot screenshots inspected at mobile and desktop widths. Inputs and buttons have explicit boundaries, labeled units and visible focus.
- Revised four-page PDF rendered and visually checked.

## Expanded pilot evidence

Production preview at port 3190, Chrome at 320x800 with reduced motion: guided prediction feedback works; opening the switch updates both SVG description and numerical readings. Resistor l8 decodes the four-band 4.7 kΩ ±5% target and shows 4.465-4.935 kΩ bounds. Switching to six bands shows red 50 ppm/°C; orange changes that to 15 ppm/°C. Five bands omit the coefficient. Leading black is not offered for the first digit. Keyboard reset works. No horizontal page overflow or uncaught page errors; l7 does not show the experiment. Log: tmp/pilot-expansion-browser.log. Mobile and desktop screenshots inspected.

The development hot-reload session failed to mount the newly added resistor chunk in one check; the separately started production build passed the same interaction path. Production preview is the verified current version. Full browser coverage is still pending.

The emitted experiment chunks are 2,495 and 2,709 gzip bytes (5,204 combined), measured with Python gzip on the production files. This excludes shared runtime, CSS and registry changes; it is not a complete before/after route bundle measurement.

Resistor reference: Vishay document 20143, https://www.vishay.com/docs/20143/colorcod.pdf, retrieved 21 November 2026 through AgentCash/Exa cached content. The UI explicitly bounds the scheme and exposes its model-dependent temperature-coefficient note. Separate unit tests cover invalid roles, counts, fractional multipliers, tolerance ranges and reference values for all three band counts.

## Issues found and addressed

- TypeScript could not narrow a grouped status union in the UI: switched to property-based narrowing.
- Early browser edits reverted during hydration: load experiment with ssr:false in the existing Client Component. Static lesson explanation remains server-rendered. Repeat browser checks passed without a warm-up interaction.
- Initial controls inherited Tailwind resets and lacked visible boundaries: added scoped control styles with 44px minimum height and focus outlines.
- Calculator current branch now shares the pure ideal-resistive function and reports overflow instead of displaying Infinity.

## Environment limits and remaining gates

Default npm run verify reached the build stage after passing lint/types/tests, then Turbopack failed to start its CSS worker in the sandbox. A sandboxed Webpack attempt hit EPERM creating an output directory. Running the Webpack build outside that sandbox succeeded. No package script or bundler default was changed to hide this limitation.

Browser automation required the installed Chrome executable and local-network access outside the sandbox. No production service was changed.

Not yet established: full assistive-technology/contrast audit, 200% browser zoom, complete compressed bundle delta, production field Web Vitals, credentialed review, learner outcomes or saved-experiment migration. These remain explicit release gates. All three pilot topics now have local implementations; the reviewed release milestone is not complete.

## Local preview

Set NEXT_PUBLIC_INTERACTIVE_LABS=true in the process environment before starting/building. Circuit/Ohm's-law pilot: /learn/electrical-fundamentals/l9. Resistor pilot: /learn/electrical-fundamentals/l8. Without that flag, they stay off. Disable the flag and rebuild to roll back. Current experiment state is in memory only; formative feedback does not write legacy progress.

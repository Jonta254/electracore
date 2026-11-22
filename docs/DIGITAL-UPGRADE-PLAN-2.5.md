# ElectraCore 2.5 - Full-platform learning studio plan

Revision completed: 22 November 2026; primary-reference update: 22 November 2026. Supersedes the 2.0 blueprint and extends the 2.1 pilot through all nine courses. Original PDF retained unchanged. Local implementation has started; no deployment is implied.

## 1. Decision and scope

Current implementation: 45 topic-specific guided lesson drawings (all 31 Electrical Fundamentals readings plus 14 selected readings across the other eight courses), a nine-course lab hub, a focused related model for every course, shared concept cards/guided examples/reflection tools across all 223 structured lessons, focus mode on all 280 lesson routes, and refreshed home/catalogue/tool discovery. Full implementation details and limits are in docs/PLATFORM-ROLLOUT.md. This is an implemented local platform expansion, not a claim that every lesson has a complete simulator.

Upgrade existing lessons in place. Preserve nine courses, 280 lesson IDs, routes, assessments, notes, calculator history and learning progress. Build reusable, bounded experiments alongside existing explanations. Use 2D by default; introduce 3D only where spatial inspection improves a stated objective. Maintain educational and preliminary-design scope.

The first vertical slice is the Ohm's-law lesson, electrical-fundamentals:l9. Add open/closed-circuit exploration to this same experiment before building a separate circuit-construction interface. Plan resistor-band work as a supplemental resistance experience associated with l8; there is no dedicated colour-code lesson in the existing first 37 lessons. Do not invent or renumber curriculum IDs to satisfy the original three-pilot description.

## 2. Audited baseline and evidence limits

Local repository: https://github.com/Jonta254/electracore. Baseline commit: 7247f963ce7e821fd371d1cb6002e2c919442ed3. Inspected on 20 November 2026. Existing unrelated untracked product-tour script was left untouched.

package.json specifies Next.js 16.3.4, React 19.2.4, TypeScript and Tailwind 4. courseTopology.ts enumerates nine courses totaling 280 lessons. CURRICULUM-MATRIX.md records 223 structured enhancements and 280 review records. Crucially, these are editorial/source/calculation review records: the matrix states that no credentialed professional approvals are recorded. Replace the original phrase '280 reviewed lessons' with this distinction in release claims.

CourseExperience.tsx owns the course data and exports the LessonContent renderer. The course overview links to dedicated /learn/[slug]/[lessonId] routes, whose LessonExperience imports that renderer. The optional experiment is attached to its reading-lesson branch. Existing access and assessment policies continue to govern routes and completion.

Verified sources: package.json; app/learn/courseTopology.ts; app/learn/[slug]/CourseExperience.tsx; app/learn/[slug]/[lessonId]/LessonExperience.tsx; app/learn/progress.ts; docs/CURRICULUM-MATRIX.md. This is a local audit, not proof that production runs this commit.

## 3. Research and resulting decisions

Primary-source content was retrieved on 20 November 2026 using AgentCash/Exa; responses were cached source content, not proof of live publication freshness. Decisions below distinguish source requirements from proposed project targets.

- W3C Understanding SC 2.5.7: drag operations need a non-drag single-pointer alternative; keyboard equivalence alone does not satisfy that criterion. Start with labeled numeric inputs and ordinary buttons. A future wiring canvas must support select-source/select-destination clicks as well as keyboard operation. https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- OpenStax University Physics, section 9.4: V=IR describes ohmic behavior; it is not universal for nonlinear components. Limit the initial model to fixed ohmic resistance. Do not portray incandescent brightness, diode behavior or temperature response using an unexplained linear resistor. https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law
- Vishay document 20143, Color Code and Standard Resistance Series (revision 28 August 2009), retrieved 21 November 2026: defines four-band and five/six-band roles, fractional multipliers, tolerances and model-dependent TCR markings. The l8 experiment implements this declared scheme, not a universal manufacturer lookup. Supported sixth-band coefficients are brown 100, red 50, orange 15, yellow 25, blue 10 and violet 5 ppm/°C. https://www.vishay.com/docs/20143/colorcod.pdf
- Google Web Vitals: target LCP at most 2.5 seconds, INP at most 200 milliseconds and CLS at most 0.1 at the 75th percentile, separately for mobile and desktop. These are field targets; build success and lab scores cannot establish them. https://web.dev/articles/vitals
- Next.js lazy-loading documentation: dynamic imports can split Client Components; conditional rendering can defer loading until needed. Keep the optional experiment in a dynamic chunk and preserve static lesson content. The experiment uses ssr:false so its inputs appear with the working client component, avoiding edits to not-yet-hydrated controls. https://nextjs.org/docs/app/guides/lazy-loading

Benchmark library retained from 2.0: PhET Circuit Construction Kit DC, Falstad, EveryCircuit, Wokwi, MIT OCW 6.002 and All About Circuits. These remain inspiration candidates; this revision does not claim a new feature, license or embedding audit of them. Use original artwork and obtain license evidence before importing external simulator code or assets.

## 4. Product and interaction contract

Keep /learn and existing course/lesson URLs. Lesson structure remains explanation, optional experiment, worked calculation, challenge and existing knowledge check. Guided mode should offer prediction, manipulation, observation and explanation; later Explore mode may allow topology editing within the declared model. Contextually link existing calculators rather than create competing calculation engines.

Use graphite surfaces with labeled amber/cyan/green/red states. Do not communicate path or correctness through colour alone. Every control needs a visible label, clear focus, usable touch target and informative invalid state. Use responsive SVG for future circuit art, text equivalents for every meaningful state and pause/static alternatives for motion. Schematic and object views must share state when introduced.

The first experiment deliberately uses text and standard controls. Visual circuit artwork, saved experiments, undo/redo, presets, instructor view and full exploratory wiring are subsequent work, not claims about the current slice.

## 5. Model contract and correctness

Implemented model: one ideal DC voltage source, one fixed resistor and one ideal switch. All internal values use SI units. Positive conventional current follows source positive through the resistor to source negative. Signed voltage is supported by the pure model; the teaching UI bounds input to 1-24 V and 10-1000 ohms.

Closed path: I=V/R and load power P=VI. Open path: zero steady-state current and power. Zero-resistance closed paths return an explicit short/degenerate state without a plausible finite current. Non-finite inputs, negative resistance and arithmetic overflow return explicit invalid states. No thermal, source-impedance, lamp, semiconductor, transient or installation-compliance behavior is modeled.

Use idealResistiveCurrent in both the existing calculator's current branch and the experiment. Test source/load balance and V=IR on positive, zero and reversed voltage, plus open paths, shorts and invalid inputs. Reference-fixture acceptance uses absolute error at most 1e-10 for the bounded fixtures; future general networks must define scale-aware relative and absolute tolerances before implementation.

Challenge: reach 20 mA with a closed path, accepting at most 0.1 mA absolute error on the unrounded current. It is formative feedback only and does not write lesson completion. A future graph solver needs explicit node/edge schemas, reference node, source constraints, floating-network detection and singular-system handling before it replaces the bounded model.

Resistor model: four bands contain two significant digits, multiplier and tolerance; five bands add a third significant digit; six add the supported temperature coefficient. Compute nominal resistance from significant digits times multiplier; derive tolerance bounds from the unrounded nominal. Reject unsupported roles, band counts and leading zero. Missing tolerance bands and zero-ohm links are explicitly outside the exercise. The challenge accepts 4.7 kΩ at ±5%; temperature coefficient is not tolerance. Power rating and voltage limits cannot be inferred from colours.

## 6. Curriculum manifest and reusable engines

docs/visual-enhancement-manifest.json now maps all 280 lessons across nine courses by stable course slug and lesson ID. Each row records title, primary experience, implementation status, experiment identifier, related course-lab route and review status. It distinguishes 223 structured study-tool lessons, embedded preview experiments and preserved assessments. Uniqueness, topology, counts and title matching are tested. A related course lab does not imply a bespoke simulator for each lesson.

Implemented bounded course models now include resistor networks, balanced three-phase waves, two-switch logic, ideal fault current, fixed-resistance cable losses, simplified daily solar energy, fictional motor-command latch, resistance lead compensation and average illuminance. Next engines: general graph-based ideal DC, richer virtual instruments, nonlinear components, transient response and deterministic challenge evaluation. Each needs a declared domain, units, assumptions, reference fixtures and an accessibility alternative. AC/transient and SPICE integration require separate numerical and license evaluation. Prioritize each of the remaining eight courses by instructional value and review risk; do not build 280 bespoke apps.

Each new enhancement specification must include objective, prerequisites, prediction, actions, expected observations, worked math, misconceptions, challenge rules, nonvisual alternative, sources, review identity/status and verification evidence.

## 7. Persistence and compatibility

Preserve electracore.calc.history.v1, ec-progress, ec-completed-{courseSlug} and electracore.learning.v2. Existing lesson completion remains authoritative. The embedded Ohm/resistor pilots retain in-memory state; the nine course labs now support explicit browser-local checkpoints.

The isolated electracore.experiments.v1 root has version 1 and one optional record per course lab. Checkpoints store model version, preserved course/lesson IDs, valid numeric controls, drawing view, switching/overload condition, optional explanation and save timestamp. They do not store assessment scores or issue lesson completion. Restore is explicit; the fictional motor restores stopped. Reset changes current controls without deleting a checkpoint, while Delete saved copy is scoped to that lab.

Unknown input is validated against the current lab's field names and bounds. Unsupported root/model versions and corrupt data remain unchanged; unknown entries for other labs survive a scoped write. Denied/quota storage reports failure without breaking the live model. Unit/browser checks cover persistence, future/corrupt records and unchanged legacy data. Account sync and cross-device backup remain optional future work.

## 8. Measurable acceptance and release evidence

- Mathematics: bounded reference tests pass; invalid states never display NaN or Infinity. General-network accuracy remains a separate gate.
- Compatibility: course count, all IDs and assessment mappings remain; existing progress and notes tests pass. Experiment feedback cannot mark a lesson complete.
- Interaction: voltage, resistance, switch, reset and challenge work; blank and out-of-range values receive clear feedback. Test both route entry points, including navigation between lessons.
- Accessibility: keyboard-only and click/tap operation, visible focus, 200% zoom, no horizontal overflow at 320 CSS px, reduced motion, contrast and screen-reader output require manual browser evidence. Target WCAG 2.2 AA; do not claim conformance from lint alone.
- Performance: proposed pilot budget is at most 30 kB additional compressed JavaScript on the activated lesson, no 3D dependency and no new third-party requests. Record the production-bundle delta. Use throttled mobile lab runs as diagnostics and real-user p75 metrics for the Web Vitals targets in section 3.
- Learning: proposed usability gate is at least four of five consenting pilot learners completing the controls/challenge without assistance and explaining the inverse resistance relationship. This is a formative usability check, not proof of learning efficacy. Broader outcomes require a larger designed evaluation.
- Engineering: npm run verify, model fixtures and manifest consistency tests pass. Browser and performance evidence must be recorded separately.
- Release: preview review, owner decisions, known limitations and rollback recorded before enabling the flag. Disable NEXT_PUBLIC_INTERACTIVE_LABS and rebuild/redeploy for rollback; this is a build-time public flag, not an instant remote toggle.

## 9. Ownership and review decisions

These are proposed responsibilities, not invented staff assignments. Product owner accepts objectives, scope and learner pilot. Engineering lead owns renderer integration, schemas and numerical implementation. Electrical educator/domain reviewer checks model explanations and reference answers. Credentialed reviewer approves operational/high-risk content against the chosen jurisdiction. QA/accessibility reviewer owns device, keyboard and assistive-technology evidence. Release owner enables the preview/production flag and records rollback.

Actual names and availability are unassigned. No milestone requiring their sign-off may be described as accepted until a named person records a decision, date and reviewed version. Low-risk local implementation can proceed while those assignments remain open.

## 10. Effort, dependencies and budget

Planning assumption: one full-time experienced engineer, a part-time electrical educator (about one day/week) and part-time QA/accessibility help (about one day/week), with timely review access. These are staffing assumptions, not booked people.

Audit and manifest: 3-5 engineer-days. Shared shell and bounded model: 5-8 days. Three pilot experiences and integration: 7-12 days. Pilot release hardening: 3-5 days. Sequential pilot total: 18-30 engineer-days (roughly 4-6 working weeks), excluding blocked review time. A general graph solver is not included in that bounded pilot estimate.

Full Fundamentals expansion: provisional 3-5 additional weeks; remaining eight courses: provisional 8-16 weeks; broader hardening: 1-2 weeks. Re-estimate after pilot throughput and review results. Do not promise a fixed date from these ranges.

Budget formula: engineer-days multiplied by agreed daily rate, plus educator and QA review days at their rates, plus approved asset/licensing and hosting costs. Rates, currency and spending cap are not supplied, so no currency total is asserted. No recurring service purchase is required for the bounded pilot.

Dependencies: stable renderer contract, named educational reviewer, browser/device coverage and preview access. Expansion depends on measured pilot results, licensed/original assets and content-specific numerical models. Operational wiring instruction additionally depends on jurisdiction and credentialed approval.

## 11. Implementation status and next backlog

Full-platform rollout adds /labs and nine /labs/[slug] routes; global navigation/search entries; illustrated lab cards; numerical workbenches; original state-linked circuit drawing; amplitude-sensitive waveforms; prediction and reasoning panels; home/catalogue invitations; shared study tools and focus mode; calculator/designer/reference exploration links; and sitemap entries. Existing print/download content excludes interactive controls. Browser tests preserve legacy progress. See docs/PLATFORM-ROLLOUT.md for the supported scope.

Implemented locally in this revision: audited commit evidence; 37-row manifest; pure bounded ideal-DC model; shared calculator current function; optional dynamically imported l9 experiment with a state-linked circuit SVG, guided prediction and open/closed switch; l8 four/five/six-band resistor experiment with labelled SVG, selectors, tolerance bounds, TCR and deterministic challenge; reset controls; numerical and manifest tests. Flag defaults off unless NEXT_PUBLIC_INTERACTIVE_LABS=true at build time.

Browser-checked on 21 November: mobile controls, current/power update, open-path output, challenge pass/fail, blank-input blocking, reset, keyboard switch operation and lesson isolation; no uncaught page errors. These are smoke checks, not full WCAG conformance. Browser testing exposed an early-edit reset during client hydration; rendering the interactive controls client-side resolved it in the repeat check.

Expanded production-browser checks passed at 320 CSS px: guided prediction, open-path SVG/readings, 4/5/6-band switching, target challenge and bounds, supported TCR changes, keyboard reset and route isolation; no horizontal overflow or uncaught page errors. The pilot tests passed; the subsequent full-platform run passes 118 unit/consistency tests and builds 322 static pages through production Webpack. The two experiment chunks total 5,204 gzip bytes, excluding shared code/CSS and registry delta.

Next: full accessibility and bundle measurements; named review; isolated saved experiment schema and release review. The three pilot topics now have local implementations, but this does not establish release readiness or credentialed content approval.

Then add a graph solver and conservation visualization, expand the 37 lessons by objective, and roll out course by course. Retain professional review requirements for protection, earthing, live measurements and installation procedures. Monitor faults and learner feedback after release.

## 12. Risks and controls

Incorrect teaching: bounded models, shared equations, fixtures and domain review. Data loss: no new progress writes in the first slice, then isolated versioned records. Mobile friction: standard controls and click alternatives before drag interfaces. Excessive bundle cost: dynamic import and measured budget. Unsafe operational implications: explicit educational scope and named jurisdictional review. Scope growth: manifest statuses and staged engine contracts. Review bottlenecks: visible unassigned owners and no false approval claims.

Verification results are recorded in docs/DIGITAL-UPGRADE-VALIDATION.md after the local checks. A passing build is not a deployed release or a completed accessibility/learning evaluation.


## 13. Full-platform validation and remaining release gates

All nine course labs passed numerical-output and interaction smoke tests in production Chrome. Concept reveal/navigation, progressive worked steps, reflection, focus mode and legacy progress preservation passed. Home, catalogue, lab hub, calculators, designer, references and representative lesson/lab routes fit at 320 CSS px without horizontal overflow. Final visualization and cross-course navigation evidence is recorded in the validation document.

The visual direction retains graphite/amber/cyan, adds original course illustrations, softly lit workbench panels, readable live meters, paper-toned concept cards and keyboard/click controls. It introduces no 3D or autoplay dependency. New lab models are bounded educational relationships and do not certify installations or model real safety circuits. Reflection drafts are saved only through an explicit local Save action.

Release work still includes credentialed electrical review, comprehensive assistive-technology/contrast evaluation, field Web Vitals, before/after bundle measurements, learner outcomes and any future saved-experiment migration. No production deployment was performed. Keep review status honest and record named acceptance before a reviewed rollout.


## 14. Realistic apparatus and research provenance

The visual revision replaces abstract lab glyphs with nine original equipment plates: a DC supply and resistor board, changeover switch faces and indicator, a fictional loop-impedance apparatus, generic oscilloscope, copper cable cutaway, PV module/frame, contactor and separate overload, resistance meter/leads, and LED luminaire/work plane. Both Equipment illustration and Model diagram modes share numerical state. Readable component keys explain the object-to-model mapping; invalid input pauses the drawing.

Equipment illustrations now appear in the lab gallery, course catalogue, nine course overviews and the nine related lesson sections. The existing CC0 photograph is accurately labelled as an analog multimeter, separately from the generic digital teaching meter. The drawings do not transfer physical ratings, exact dimensions, terminal layouts, manufacturer certification or installation approval. No external manufacturer image or protected standards drawing was copied.

The public /labs/references register lists ten primary references and nine illustration records, with scope and limitations. Each lab has its applicable reference panel. Research covers OpenStax circuits/power, Hager switch functions, MIT balanced phases, Tektronix scope vocabulary, DOE PV structure, Schneider contactor/overload functions, Fluke resistance/relative measurement, and CIE illuminance. The Commons photograph licence was rechecked. Full URLs, retrieval limits, failed/resolved source paths and media provenance are recorded in docs/VISUAL-RESEARCH-2026-11-21.md and docs/SOURCE-REGISTRY.md.

Validation: 112 tests pass. Production Chrome verifies every equipment drawing, unique SVG identifiers, component keys, source panels, state-preserving diagram toggles, live supply/network/meter/scope/switch/contactor/solar/lighting changes, invalid-input pause, the authentic photo/licence and 320px course/lab/lesson layouts. Final build results are recorded in the validation document. Engineering and complete accessibility review remain open; no deployment was performed.


## 15. Saved work, input clarity and keyboard polish

The 22 November polish adds explicit Save experiment and Save explanation checkpoints, Restore saved and scoped Delete saved copy actions. The new electracore.experiments.v1 namespace stores valid controls, drawing view, optional reflection, preserved course/lesson IDs, model version and timestamp. It neither writes legacy progress/history/notes keys nor performs background or account synchronization. Restore is explicit, and the fictional motor always restores stopped until a new Start command. Reset changes the working experiment without deleting the saved checkpoint.

The lab hub shows saved work when checkpoints exist. Current-versus-saved state and local timestamps make unsaved changes visible. Corrupt/future store formats and unsupported model records are left unchanged; denied/quota storage errors do not break calculations or falsely confirm a save. Detailed persistence contract and test scope: docs/POLISH-2026-11-22.md.

Numeric controls now identify each invalid field, expose range/help and error associations to assistive technology, and pause the drawing without clamping the calculation to a plausible value. Rounded readings remove negative-zero display artifacts while retaining unrounded calculations. The skip link now transfers keyboard focus to the main-content container as well as bypassing navigation. Tablet layouts give the apparatus illustration full width and arrange numeric controls in two columns.

Verification covers save/reload/explicit restore, controls/drawing/reflection continuity, scoped reset/delete, saved-work discovery, motor stop/trip recovery, legacy-data preservation, future/corrupt/denied/quota storage, 320/768/1440px layouts and a 200% CSS-zoom reflow approximation. This supplements rather than replaces a comprehensive assistive-technology audit. All 118 unit/consistency tests and the 322-page production build are recorded in the validation document after this pass. Professional review, field performance, full accessibility evaluation and deployment remain separate release gates.


## 16. Guided lesson drawings and visual explanations

The lesson layer now uses original SVG drawings for 45 registered reading lessons. All 31 Electrical Fundamentals readings receive a topic-specific guide, from charge and carrier direction through networks, AC relationships, components and measurement. Fourteen selected readings across the other eight courses add switching contact paths, fault-loop equivalents, balanced phases, voltage drop, PV energy, starter logic, instrument topology and lighting geometry. The other lessons retain their existing visual and study experiences; no claim of 280 new drawings is made.

Each guide combines three selectable explanatory stages, a live caption, Previous/Next controls, a text equivalent, an enlarged internally scrolling viewport and an explicit model boundary. Exploration does not save completion or alter assessments. Existing duplicate diagrams are suppressed only for mapped lessons. Downloaded handouts retain the SVG and all explanations with controls removed. Print uses the complete text equivalent.

New primary research checks OpenStax 9.2 for metal-carrier drift, 10.5 for the RC exponential, 14.2 for self-induction and 15.2 for ideal sinusoidal relationships. Exact links, retrieval dates and attribution limits are in docs/LESSON-VISUALS-2026-11-22.md and the source registry. Drawings are authored in the repository rather than copied from source artwork. The RC landmark, scope scale and KVL numerical examples have deterministic calculation tests.

The updated coverage manifest retains all 280 original lesson records and the existing experiment-preview statuses. Lint, TypeScript and 121 tests pass; the production build generates 322 pages. Final browser and print evidence is in docs/DIGITAL-UPGRADE-VALIDATION.md. Credentialed professional approval, comprehensive assistive-technology evaluation and production deployment remain outside this completed local pass.

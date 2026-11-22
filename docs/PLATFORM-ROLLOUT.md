# Full-platform learning studio - 21 November 2026

## Delivered scope

The later visual-discovery pass adds `/learn/visuals`: a searchable, course-filtered gallery and compact list for all 45 guided lesson drawings, with three suggested journeys and direct lesson anchors. Course/lab discovery, global search and individual guides link to it. Shared study tools now provide clearer accessibility feedback and an explicit plain-text reflection download. Scope: `VISUAL-DISCOVERY-2026-11-22.md`; validation results remain in `DIGITAL-UPGRADE-VALIDATION.md`.

The existing Next.js application now has an integrated visual learning studio. This is a local implementation; no production deployment or credentialed content approval is implied.

- `/labs` presents nine illustrated course experiments. Each `/labs/[slug]` has live numerical readings, labelled range and precise numeric inputs where applicable, reset, an optional written prediction, explanatory reasoning and explicit model limits.
- Models cover series/parallel resistors, two-way switching logic, ideal prospective fault current, balanced three-phase waveforms, fixed-resistance cable loss, simplified daily solar energy, a fictional motor-command latch, two-wire resistance measurement and ideal average illuminance.
- All 223 structured enhanced lessons use the source lesson's actual terms, worked steps and knowledge-check explanation in concept cards, a progressive walkthrough and a reflection activity. No generated replacement content is inserted into existing assessments.
- All 280 lesson routes retain their existing IDs and completion policies. A new focus mode removes syllabus/reading rails; a course-lab link connects each lesson route to its related course model.
- Home and course catalogue introduce the labs. The catalogue has illustrated course cards. Primary desktop/mobile navigation and search include labs. Calculators, circuit design and reference pages connect back to labs/courses through a contextual exploration panel.
- Original content, assessments, professional-review notices, notes, progress keys, handout/print support and calculator history remain authoritative. Study activities never mark lessons complete. New reflection drafts are in-memory only and are labelled accordingly.

## Visual direction

Retain graphite, amber, cyan and the existing brand. Add course-specific accents, original schematic illustrations, softly lit workbench surfaces, large numerical readings and occasional warm paper-like concept cards. Use typography, labels and state text alongside colour. Avoid ornamental 3D and autoplay animation. Respect reduced motion and provide native keyboard/click controls.

The subsequent realism revision replaces abstract lab-card glyphs with nine original equipment plates. Each lab has Equipment illustration and Model diagram modes sharing one state, readable component explanations and visible scoped primary references. All course cards/overviews and the related lesson sections reuse the apparatus illustrations. The measurement lab includes the authenticated CC0 analog-meter photograph with attribution. `/labs/references` exposes ten primary references and nine illustration records. Details: `docs/VISUAL-RESEARCH-2026-11-21.md`.

## Numerical contracts

All models are pure bounded functions in `app/labs/models.ts`. UI rejects empty, non-finite or out-of-range inputs without silently substituting a plausible answer. Reference tests check network conservation, three-phase cancellation/RMS, energy/loss/illuminance fixtures, measurement compensation and stop/overload recovery. None of the labs is an installation-approval tool, a real safety circuit or a substitute for exact equipment data.

Related lesson links preserve context: Fundamentals l11, Domestic l13, Protection l6, Three-phase l1, Cable l11, Solar l9, Industrial l1, Inspection l3 and Lighting l16. These lessons supply the existing technical explanations and source metadata. The first Ohm/resistor pilots remain available under their prior flag.

## Coverage and review limits

The 280-row manifest now distinguishes embedded preview experiments, interactive study tools and preserved assessments. A course lab is a focused related model, not a claim that every lesson has a complete simulator. High-fidelity nonlinear, transient, thermal, protection coordination and installation-compliance models remain outside these contracts.

Full credentialed electrical review, comprehensive assistive-technology evaluation, production Web Vitals, account sync and a learner-outcomes study remain release work. Preserve review status until named reviewers accept exact versions. Validation results and known environment limits are recorded in the validation document; the existing production deployment is unchanged.

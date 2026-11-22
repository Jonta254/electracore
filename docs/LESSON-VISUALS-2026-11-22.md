# Lesson visual guides - 22 November 2026

45 reading lessons now have original, topic-specific SVG guides with three explicit explanatory steps. All 31 Electrical Fundamentals readings are covered. Fourteen additional guides cover domestic switching (3), protection (1), three-phase systems (3), cable voltage drop (1), solar PV (2), industrial control (1), inspection/testing (1) and LED lighting (2).

The registry is `app/learn/visuals/registry.ts`. Its lesson IDs are authoritative for this enhancement; the existing 280 lessons, assessment IDs and progress contracts remain intact. The 280-row visual manifest records each new drawing kind while retaining the two experiment-preview statuses. The remaining reading lessons keep their existing diagrams and study tools; this pass does not claim 280 new drawings.

## Learning behavior

Each guide offers three selectable stages, Previous/Next controls, a live explanatory caption, an internally scrolling enlarged drawing, keyboard focus and a complete text equivalent. The drawings use labels, line styles and text as well as color. There is no automatic animation or timed progression. Exploring a guide does not mark a lesson complete or write progress. The lesson contents navigation includes Visual guide where applicable.

The original generic diagram is suppressed only where a registered guide replaces it. The existing equipment cards and optional Ohm/resistor experiments remain. Downloaded handouts retain inline SVG, all three explanations, model boundaries and reference links, while removing interactive controls and enlarged widths. Print exposes the complete text equivalent.

## Engineering scope

These are original explanatory drawings, not copied manufacturer figures or construction drawings. Circuit examples use ideal sources, fixed resistors and stated meter assumptions. Atom rings are explicitly not electron orbits. Carrier arrows describe average metal drift, not signal speed. Capacitor and inductor waveforms are independently normalized with an explicit voltage/current legend. The RC curve is analytic and reaches 1-exp(-1), about 63.2%, at one time constant. Scope readings state volts/division, time/division and a 1x probe assumption.

Switches illustrate contact paths rather than physical terminal positions. Fault-loop drawings are equivalent models, not installation topologies. PV/LED junctions are qualitative energy-transfer illustrations, not package sections. Lighting geometry explains incident flux per reference area, not a point-by-point illuminance result. Instrument topology is educational and is not an operational test procedure. Credentialed professional approval remains pending.

## Research and attribution

Primary sources retrieved on 22 November 2026; claims were checked against source text rather than relying on generated summaries:

- [OpenStax, University Physics Volume 2, 9.2: Model of Conduction in Metals](https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals): average metal electron drift opposes the field; random carrier motion and signal propagation are distinct.
- [OpenStax 10.5: RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits): charging exponential, time constant RC and the 63.2% landmark.
- [OpenStax 14.2: Self-Inductance and Inductors](https://openstax.org/books/university-physics-volume-2/pages/14-2-self-inductance-and-inductors): induced emf and opposition to current change. This retrieved section is used for induction, not as evidence for an energy formula.
- [OpenStax 15.2: Simple AC Circuits](https://openstax.org/books/university-physics-volume-2/pages/15-2-simple-ac-circuits): ideal sinusoidal resistor/capacitor/inductor relationships and phase conventions.

The guide also reuses the primary references checked on 21 November: OpenStax 10.2 for resistor networks, Fluke for resistance-measurement limitations, MIT 6.061 for balanced polyphase networks, CIE for illuminance and U.S. DOE for PV conversion. Exact links and dates accompany the relevant guides and remain in the source register. No source artwork was imported; the SVG geometry is authored in this repository. Research supports the stated concepts, not a claim of installation compliance.

## Verification

Automated tests check that every registered guide maps to an existing reading lesson, every fundamentals reading is covered, all guides have three substantive captions and a model boundary, and the manifest agrees with the registry. Numerical fixtures verify RC landmarks, phase direction, scope scaling and KVL balance. Browser results and build evidence are recorded in `DIGITAL-UPGRADE-VALIDATION.md` after completion.

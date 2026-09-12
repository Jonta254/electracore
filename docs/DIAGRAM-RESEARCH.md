# Electrical diagram research and editorial standard

Last technical review: 12 September 2026

## Decision

ElectraCore diagrams are instructional technical documents, not decorative illustrations. Each lesson must have its own semantic diagram key, title, accessible description, topology and lesson-specific annotations. Shared drawing primitives are permitted; reusing an unchanged diagram for a different concept is not.

The displayed diagram form must match the teaching objective:

- **Schematic** for electrical function and logical relationships.
- **Wiring diagram** for conductor-to-terminal relationships.
- **Single-line diagram** for distribution architecture.
- **Functional block diagram** for energy, signal or evidence flow.
- **Section / construction view** for semiconductor, cable and equipment layers.
- **Plot or geometric view** for curves, phasors and photometry.

Every simplified view is identified as a teaching diagram. It must not imply that it is a construction issue drawing, prove compliance, or replace the project design, current local rules, manufacturer instructions or competent verification.

## Primary-source findings applied

1. The IEC identifies IEC 60617 DB as its standardized graphical-symbol collection for electrotechnical diagrams. ElectraCore therefore uses familiar conductor, connection, switch, semiconductor, protective-device and instrument conventions, while avoiding claims that an independently redrawn teaching symbol is a licensed normative reproduction. Source: [IEC TC 3 — Standard as database](https://tc3.iec.ch/standard-as-database/) and [IEC 60617 database](https://webstore.iec.ch/en/publication/2723), accessed 12 September 2026.
2. CIE defines illuminance as incident luminous flux density at a surface and expresses it in lux, equal to lumens per square metre. The photometry diagrams therefore keep flux, work-plane area, illuminance and efficacy as separate quantities and label average calculations as average—not point-by-point or uniformity proof. Source: [CIE e-ILV, illuminance 17-21-060](https://www.cie.co.at/eilvterm/17-21-060), published December 2020, accessed 12 September 2026.
3. The US Department of Energy distinguishes phosphor conversion, colour mixing and hybrid white-LED systems. LED diagrams therefore do not depict the semiconductor junction itself as inherently producing white light. Source: [US DOE — LED Basics](https://www.energy.gov/cmei/ssl/led-basics), accessed 12 September 2026.
4. The DALI Alliance states that DALI power and data share a two-wire bus and that the pair is generally polarity-insensitive. Its designer guide permits line, tree, star and combinations but excludes ring and mesh topology. The DALI lesson now shows a bus architecture rather than a mains power chain and explicitly marks the no-ring boundary. Source: [DALI Alliance — Introduction](https://www.dali-alliance.org/dali/) and [Specifying with DALI: a lighting designer's guide](https://www.dali-alliance.org/data/downloadables/4/3/6/diiase001a-specifying-with-dali-a-lighting-designers-guide.pdf), accessed 12 September 2026.
5. The UK HSE says escape routes must be sufficiently lit for safe emergency use and points dutyholders to BS 5266-1. Government fire-risk guidance distinguishes standalone emergency units from emergency provision incorporated into normal fittings. Emergency diagrams therefore separate coverage objective, supply architecture, operating mode, local failure sensing and test records instead of showing one generic battery path. Sources: [HSE — Planning for incidents and emergencies](https://www.hse.gov.uk/event-safety/incidents-and-emergencies.htm) and [GOV.UK — Fire safety risk assessment: offices and shops](https://www.gov.uk/government/publications/fire-safety-risk-assessment-offices-and-shops/fire-safety-risk-assessment-offices-and-shops-accessible), accessed 12 September 2026.
6. IEC 62386 treats DALI control gear as equipment controlled by digital signals on a bus system. ElectraCore keeps the control bus visually distinct from the luminaire power supply and does not present DALI, PWM and 0/1–10 V terminals as interchangeable. Source: [IEC 62386-102 overview](https://webstore.iec.ch/en/publication/6955), accessed 12 September 2026.

## LED course diagram register

The 24 diagrams are now routed one-to-one: junction operation; efficacy boundary; package construction; thermal path; technology evidence; CC/CV topology; PF versus efficiency; dimming interfaces; driver window; selection gates; emergency coverage; emergency supply architecture; maintained states; test records; local failure sensing; photometric quantities; lumen method; room index; calculation chain; CCT and tint; colour rendering; glare geometry; DALI bus; and final evidence map.

Automated tests enforce all 24 keys, unique titles, accessible descriptions and critical content distinctions. Visual QA must additionally check 360 px, tablet and desktop widths, print output, text clipping, colour contrast and that each figure still communicates when read through its title and description only.

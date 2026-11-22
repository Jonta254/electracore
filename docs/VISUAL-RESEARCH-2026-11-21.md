# Equipment illustration and primary-source research

Reviewed: 21 November 2026. This revision adds original equipment drawings, source attribution and explicit scope to the platform. It does not introduce approved installation drawings or real-device certifications.

## What changed

All nine lab cards use original SVG apparatus illustrations. Each lab can switch between Equipment illustration and Model diagram without changing numerical state. The meter display, supply setting, resistor connection, scope traces/cursor, switch position/indicator, solar daily-energy display, cable loss, lighting value and contactor/overload indicators follow the existing model. Component keys supply readable text equivalents. Invalid numerical input pauses the drawing rather than displaying a plausible result.

Course catalogue cards, all nine course overviews and the nine related lesson sections reuse the same illustration system. The measurement lab separately presents the existing authenticated analog-meter photograph. The homepage alt text was corrected from digital to analog after inspecting the image.

## Primary sources and exact use

| Source | Supports | Limits |
|---|---|---|
| OpenStax University Physics Vol. 2, 10.2: https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel | Same current in series; common branch voltage and summed currents in parallel | Ideal model, no physical resistor ratings |
| OpenStax 9.4: https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law | Linear ohmic relationship and applicability limits | No nonlinear, thermal or device-approval claims |
| OpenStax 9.5: https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power | Electrical power and fixed-resistance I-squared-R losses | No conductor temperature or installation cable selection |
| Hager switch manual: https://assets.hager.com/step-content/P/HA_22832252/Document/std.lang.all/WGML1XX-WGCXL1XX_SWITCH-INTERMEDIATE-SWITCH_EN_2019-04_MANU.pdf | Changeover/common contact functions, two-way/intermediate distinction | Product-specific document; its drawings were not copied and its terminal layout is not transferred to the teaching apparatus |
| MIT OCW, J. L. Kirtley, 6.061 Chapter 3: https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/c6393a58319200a5344752de0cf47ec4_MIT6_061S11_ch3.pdf | Balanced phase spacing and ideal polyphase relationships | No unbalance, harmonics, real probing or neutral-sizing approval |
| Tektronix XYZs primer overview: https://www.tek.com/en/documents/primer/xyzs-oscilloscopes-primer | Scope vocabulary and instrument context | Public overview inspected; no claim of full primer/manual audit or image reuse |
| U.S. DOE PV technology basics: https://www.energy.gov/cmei/systems/solar-photovoltaic-technology-basics | Cells, modules, arrays, supporting structures and conversion context | Does not validate the simplified daily-energy model as a site-specific forecast |
| Schneider Electric TeSys family brochure: https://download.se.com/files?p_Doc_Ref=Contactor+Flyer+D+and+F-LINE&p_File_Name=Contactor+Flyer+D+and+F-LINE.pdf&p_enDocType=Brochure | Separate contactor, auxiliary contact and overload functions | Historical family overview; no product rating, certification, exact shape or safety claim reused |
| Fluke resistance measurement guide: https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-measure-resistance | COM/V-ohm lead roles, isolated component context and relative lead compensation | Real errors and parallel paths remain outside the simple numerical model |
| CIE e-ILV, illuminance: https://cie.co.at/eilvterm/17-21-060 | Luminous flux density and lux units | Definition only; average lux does not establish distribution or compliance |
| Aldestyo, Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Multimeter_Lab.jpg | Authentic analog-meter photograph and verified CC0 1.0 licence | Context photo only, not a validated arrangement for this exercise |

Source text was retrieved through AgentCash/Exa, including cached pages. Retrieved dates describe the research session, not universal live freshness. Failed legacy URLs for DOE and a Schneider overview were replaced by resolved primary-source URLs. A Fluke multifunction-tester manual search returned introductory material insufficient for a new technical claim; it was not used to expand the fault model.

## Media and ownership

New apparatus and model drawings are original repo-native SVG in app/labs/EquipmentIllustration.tsx, ModelDiagram.tsx and LiveTopology.tsx. No manufacturer diagram, product photo, protected standards figure or raster generation was imported. Generic shapes are informed by component function, not traced catalogue artwork. The copper cutaway dimensions, PV cell pattern, casing shapes and front-panel arrangements are illustrative.

The existing local file public/electracore-lab-multimeter.jpg is Aldestyo's 20 December 2023 photograph, 1024 by 768 pixels. Commons explicitly lists CC0 1.0 Universal. Its source, creator and licence are shown in the measurement lab. Retired generated context images remain unused.

Public research register: /labs/references. Each lab links to it and shows the sources applicable to its model, with a supported-scope statement and a limitation. Publication, accessibility and engineering-review gates from the platform plan remain applicable.

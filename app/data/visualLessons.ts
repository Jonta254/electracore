// Lightweight discovery metadata. Alignment with the drawing registry is tested.
export const VISUAL_COURSES: Record<string,string> = {
  "electrical-fundamentals": "Electrical Fundamentals",
  "domestic-wiring": "Domestic Wiring",
  "protection-fault-analysis": "Protection & Fault Analysis",
  "three-phase-systems": "Three-Phase Systems",
  "cable-sizing": "Cable Sizing & Installation",
  "solar-pv": "Solar PV & Renewables",
  "industrial-control": "Industrial Control & PLCs",
  "inspection-testing": "Inspection & Testing",
  "led-lighting": "LED & Lighting Design"
};
export const VISUAL_LESSONS = [
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l1",
    "title": "From the atom to a conductor",
    "kind": "atom"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l2",
    "title": "Count charge, keep its sign",
    "kind": "charge"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l3",
    "title": "Why materials behave differently",
    "kind": "materials"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l4",
    "title": "Two directions, one circuit",
    "kind": "flow"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l6",
    "title": "Voltage is energy per charge",
    "kind": "potential"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l7",
    "title": "Current crosses a section",
    "kind": "current"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l8",
    "title": "Length, area and material",
    "kind": "resistance"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l9",
    "title": "Connect voltage, current and resistance",
    "kind": "ohm"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l11",
    "title": "One path through two resistors",
    "kind": "series"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l12",
    "title": "Two branches, the same endpoints",
    "kind": "parallel"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l13",
    "title": "Reduce a mixed network in order",
    "kind": "mixed"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l14",
    "title": "Take an output from the midpoint",
    "kind": "divider"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l16",
    "title": "Balance the currents at a node",
    "kind": "kcl"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l17",
    "title": "Walk once around the loop",
    "kind": "kvl"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l18",
    "title": "Choose a reference, solve a node",
    "kind": "nodal"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l20",
    "title": "Power is a rate of energy transfer",
    "kind": "power"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l21",
    "title": "Energy is the area under power",
    "kind": "energy"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l22",
    "title": "The whole loop produces loss",
    "kind": "loss"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l24",
    "title": "Compare steady DC and alternating AC",
    "kind": "acdc"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l25",
    "title": "RMS is not the sine-wave average",
    "kind": "rms"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l26",
    "title": "Find one complete cycle",
    "kind": "period"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l27",
    "title": "Compare timing on the same cycle",
    "kind": "phase"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l28",
    "title": "Resistance and reactance are different axes",
    "kind": "impedance"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l29",
    "title": "Separate charge, store field energy",
    "kind": "capacitor"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l30",
    "title": "Capacitor current leads voltage",
    "kind": "xc"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l31",
    "title": "Current creates a magnetic field",
    "kind": "inductor"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l32",
    "title": "Inductor current lags voltage",
    "kind": "xl"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l33",
    "title": "Read an exponential response",
    "kind": "transient"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l34",
    "title": "Three measurements, different connections",
    "kind": "meter"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l35",
    "title": "A clamp responds to enclosed current",
    "kind": "clamp"
  },
  {
    "courseSlug": "electrical-fundamentals",
    "lessonId": "l36",
    "title": "Read the graticule before the number",
    "kind": "scope"
  },
  {
    "courseSlug": "domestic-wiring",
    "lessonId": "l12",
    "title": "Trace a one-way functional circuit",
    "kind": "switch-one"
  },
  {
    "courseSlug": "domestic-wiring",
    "lessonId": "l13",
    "title": "Follow either changeover path",
    "kind": "switch-two"
  },
  {
    "courseSlug": "domestic-wiring",
    "lessonId": "l14",
    "title": "An intermediate switch swaps the pair",
    "kind": "switch-intermediate"
  },
  {
    "courseSlug": "protection-fault-analysis",
    "lessonId": "l6",
    "title": "Build an equivalent fault loop",
    "kind": "fault-loop"
  },
  {
    "courseSlug": "three-phase-systems",
    "lessonId": "l1",
    "title": "Three equal phases, 120° apart",
    "kind": "three-phase"
  },
  {
    "courseSlug": "three-phase-systems",
    "lessonId": "l6",
    "title": "Star loads share a central node",
    "kind": "star"
  },
  {
    "courseSlug": "three-phase-systems",
    "lessonId": "l10",
    "title": "Delta loads form a closed triangle",
    "kind": "delta"
  },
  {
    "courseSlug": "cable-sizing",
    "lessonId": "l11",
    "title": "Follow voltage drop around the full path",
    "kind": "loss"
  },
  {
    "courseSlug": "solar-pv",
    "lessonId": "l1",
    "title": "From absorbed light to a PV circuit",
    "kind": "pv"
  },
  {
    "courseSlug": "solar-pv",
    "lessonId": "l9",
    "title": "Turn a power rating into daily energy",
    "kind": "energy"
  },
  {
    "courseSlug": "industrial-control",
    "lessonId": "l1",
    "title": "Separate command and holding paths",
    "kind": "starter"
  },
  {
    "courseSlug": "inspection-testing",
    "lessonId": "l3",
    "title": "Separate the instrument from the reading",
    "kind": "meter"
  },
  {
    "courseSlug": "led-lighting",
    "lessonId": "l1",
    "title": "A junction releases energy as light",
    "kind": "led"
  },
  {
    "courseSlug": "led-lighting",
    "lessonId": "l16",
    "title": "Connect flux to a reference area",
    "kind": "illuminance"
  }
] as const;
export const VISUAL_TOPIC_KEYWORDS: Record<string, string> = {
  atom: "atomic nucleus proton neutron electron",
  charge: "coulomb elementary charge conservation",
  flow: "electron drift conventional current",
  potential: "potential difference voltage joule coulomb",
  ohm: "ohms law voltage current resistance",
  series: "resistors series circuit resistance",
  parallel: "resistors parallel circuit branches resistance",
  mixed: "series parallel resistor network",
  divider: "voltage divider midpoint loading",
  kcl: "kirchhoff current law node junction",
  kvl: "kirchhoff voltage law loop",
  nodal: "nodal analysis node reference",
  acdc: "alternating direct current AC DC waveform",
  rms: "root mean square sine heating AC",
  period: "frequency period hertz cycle AC waveform",
  phase: "phase shift timing lead lag AC waveform",
  xc: "capacitor capacitive reactance frequency AC waveform",
  xl: "inductor inductive reactance frequency AC waveform",
  transient: "RC charging time constant exponential transient",
  meter: "multimeter voltmeter ammeter resistance measurement",
  clamp: "clamp meter enclosed current measurement",
  scope: "oscilloscope scope graticule volts divisions time frequency measurement",
  "fault-loop": "earth fault loop impedance Zs Ze protection",
  pv: "photovoltaic PV solar cell semiconductor junction",
  led: "light emitting diode LED semiconductor junction",
  illuminance: "lux lumen luminous flux lighting area",
  starter: "contactor motor start stop holding seal in overload control",
};

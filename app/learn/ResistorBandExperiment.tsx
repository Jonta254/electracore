"use client";
import { useId, useState } from "react";
import { decodeResistorBands, DIGITS, formatResistance, MULTIPLIERS, TCR, TOLERANCES } from "./simulations/resistorBands";

const PRESETS: Record<number, string[]> = { 4: ["brown", "black", "red", "gold"], 5: ["brown", "black", "black", "brown", "brown"], 6: ["brown", "black", "black", "brown", "brown", "red"] };
const PAINT: Record<string, string> = { black: "#171717", brown: "#80502c", red: "#dc3030", orange: "#ef8625", yellow: "#f4d52b", green: "#238348", blue: "#2477da", violet: "#9650c6", grey: "#8b8b8b", white: "#ffffff", gold: "#cda434", silver: "#c2c8ce" };

export default function ResistorBandExperiment() {
  const id = useId();
  const [bands, setBands] = useState<string[]>([...PRESETS[4]]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const result = decodeResistorBands(bands);
  const digitCount = bands.length === 4 ? 2 : 3;
  const roles = bands.map((_, i) => i < digitCount ? `Digit ${i + 1}` : i === digitCount ? "Multiplier" : i === digitCount + 1 ? "Tolerance" : "Temperature coefficient");
  const update = (index: number, value: string) => { setBands(current => current.map((c, i) => i === index ? value : c)); setFeedback(null); };
  return <section className="interactive-experiment" aria-labelledby={`${id}-title`}>
    <h3 id={`${id}-title`}>Decode resistor colour bands</h3>
    <p>Read significant digits first, then the multiplier and tolerance. Six-band mode adds a temperature coefficient. The labelled selectors provide the same information as the drawing.</p>
    <label htmlFor={`${id}-count`}>Number of bands</label>
    <select id={`${id}-count`} value={bands.length} onChange={e => { setBands([...PRESETS[Number(e.target.value)]]); setFeedback(null); }}>
      {[4, 5, 6].map(n => <option key={n} value={n}>{n} bands</option>)}
    </select>
    <svg viewBox="0 0 480 140" role="img" aria-label={`Resistor, read left to right: ${bands.map((c, i) => `${roles[i]} ${c}`).join(", ")}`} style={{ width: "100%", maxWidth: 600 }}>
      <path d="M20 70H125M355 70H460" stroke="#b8bec6" strokeWidth="6" />
      <rect x="125" y="35" width="230" height="70" rx="20" fill="#dfc79c" stroke="#8d7654" strokeWidth="3" />
      {bands.map((color, i) => <rect key={i} x={145 + i * (180 / bands.length) + (i >= digitCount + 1 ? 12 : 0)} y="36" width="15" height="68" fill={PAINT[color]} stroke="#302c28" />)}
      <text x="240" y="130" fill="currentColor" textAnchor="middle" fontSize="14">Read left → right; final band(s) spaced apart</text>
    </svg>
    <div className="experiment-band-controls">{bands.map((color, i) => {
      const choices = i < digitCount ? [...DIGITS].filter(c => i !== 0 || c !== "black") : Object.keys(i === digitCount ? MULTIPLIERS : i === digitCount + 1 ? TOLERANCES : TCR);
      return <label key={i} htmlFor={`${id}-band-${i}`}>Band {i + 1}: {roles[i]}
        <select id={`${id}-band-${i}`} value={color} onChange={e => update(i, e.target.value)}>{choices.map(c => <option key={c} value={c}>{c}</option>)}</select>
      </label>;
    })}</div>
    <div role="status">{result.valid ? <>
      <p>Nominal resistance: <strong>{formatResistance(result.nominalOhm)}</strong> ±{result.tolerancePercent}%.</p>
      <p>Calculation: {result.significant} × {result.multiplier} Ω. Tolerance range: {formatResistance(result.minOhm)} to {formatResistance(result.maxOhm)}.</p>
      {result.coefficientPpm !== undefined ? <p>Temperature coefficient: {result.coefficientPpm} ppm/°C (model-dependent marking; not a tolerance band).</p> : null}
    </> : <p>{result.message}</p>}</div>
    <p>Challenge: construct 4.7 kΩ ±5%. The multiplier changes the nominal value; tolerance describes its allowed variation.</p>
    <button type="button" onClick={() => setFeedback(result.valid && Math.abs(result.nominalOhm - 4700) < 1e-8 && result.tolerancePercent === 5 ? "Target met: the range is 4.465–4.935 kΩ." : "Not yet. Try significant digits 47 and multiplier 100, or 470 and multiplier 10; gold gives ±5%.")}>Check resistor challenge</button>
    <button type="button" onClick={() => { setBands([...PRESETS[bands.length]]); setFeedback(null); }}>Reset resistor</button>
    <p role="status">{feedback}</p>
    <p>Uses the <a href="https://www.vishay.com/docs/20143/colorcod.pdf" target="_blank" rel="noreferrer">Vishay 20143 marking table</a>, including its model-dependent TCR note. Other manufacturer schemes, missing tolerance bands and zero-ohm links are outside this exercise. Colours do not specify power rating or safe operating voltage; check the exact datasheet.</p>
  </section>;
}

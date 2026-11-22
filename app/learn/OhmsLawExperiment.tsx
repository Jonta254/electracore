"use client";

import { useId, useState } from "react";
import { meetsCurrentChallenge, solveIdealDc } from "./simulations/idealDc";
import IdealCircuitDiagram from "./IdealCircuitDiagram";

export default function OhmsLawExperiment() {
  const id = useId();
  const [voltage, setVoltage] = useState("12");
  const [resistance, setResistance] = useState("100");
  const [closed, setClosed] = useState(true);
  const [answer, setAnswer] = useState<string | null>(null);
  const [prediction, setPrediction] = useState("");
  const [predictionFeedback, setPredictionFeedback] = useState<string | null>(null);
  const v = voltage.trim() ? Number(voltage) : NaN;
  const r = resistance.trim() ? Number(resistance) : NaN;
  const inRange = Number.isFinite(v) && v >= 1 && v <= 24 && Number.isFinite(r) && r >= 10 && r <= 1000;
  const result = solveIdealDc(v, r, closed);
  const reset = () => { setVoltage("12"); setResistance("100"); setClosed(true); setAnswer(null); setPrediction(""); setPredictionFeedback(null); };
  return <section className="interactive-experiment" aria-labelledby={`${id}-title`}>
    <h3 id={`${id}-title`}>Explore Ohm’s law</h3>
    <p>One ideal DC source and a fixed ohmic resistor. Wires and the closed switch have zero resistance. Temperature, lamp brightness and battery losses are not modeled.</p>
    <details>
      <summary>Guided experiment: open and closed circuits</summary>
      <ol style={{ paddingLeft: "1.4rem" }}>
        <li>Predict: what happens to steady-state current when the switch opens?</li>
        <li>Open the switch and compare the path, current and power with the closed circuit.</li>
        <li>Close it again. Explain why a voltage source alone is not enough to sustain current through a broken path.</li>
      </ol>
      <label htmlFor={`${id}-prediction`}>Your prediction</label>
      <select id={`${id}-prediction`} value={prediction} onChange={e => { setPrediction(e.target.value); setPredictionFeedback(null); }}>
        <option value="">Choose a prediction</option><option value="zero">Current becomes zero</option><option value="same">Current stays the same</option><option value="higher">Current increases</option>
      </select>
      <button type="button" disabled={!prediction} onClick={() => setPredictionFeedback(prediction === "zero" ? "Correct for this ideal steady-state model. Now open the switch to observe the broken path." : "A broken path cannot carry steady-state current in this model. Open the switch and inspect the reading.")}>Check prediction</button>
      <p role="status">{predictionFeedback}</p>
    </details>
    <IdealCircuitDiagram closed={closed} valid={inRange} voltage={v} resistance={r} />
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBlock: "1rem" }}>
      <label htmlFor={`${id}-voltage`}>Source voltage (1–24 V)<br /><input id={`${id}-voltage`} type="number" min="1" max="24" step="any" value={voltage} onChange={e => { setVoltage(e.target.value); setAnswer(null); }} /></label>
      <label htmlFor={`${id}-resistance`}>Resistance (10–1000 Ω)<br /><input id={`${id}-resistance`} type="number" min="10" max="1000" step="any" value={resistance} onChange={e => { setResistance(e.target.value); setAnswer(null); }} /></label>
    </div>
    <button type="button" aria-pressed={closed} onClick={() => { setClosed(!closed); setAnswer(null); }} style={{ minHeight: 44 }}>Switch: {closed ? "closed" : "open"}</button>{" "}
    <button type="button" onClick={reset} style={{ minHeight: 44 }}>Reset experiment</button>
    <div role="status" style={{ marginBlock: "1rem" }}>
      {!inRange ? <p>Enter voltage and resistance within the labeled ranges to run this experiment.</p>
        : "currentA" in result ? <>
          <p>Path: {result.status}. Current: {(result.currentA * 1000).toFixed(2)} mA. Load power: {result.powerW.toFixed(4)} W.</p>
          <p>{closed ? `I = V/R = ${v}/${r} A; P = VI. Conventional current flows from the source’s positive terminal through the load to its negative terminal.` : "The open switch breaks the path: steady-state current and load power are zero."}</p>
        </> : <p>{result.message}</p>}
    </div>
    <p>Try doubling voltage at fixed resistance, then doubling resistance at fixed voltage. Challenge: close the switch and deliver 20 mA (within 0.1 mA).</p>
    <button type="button" disabled={!inRange} onClick={() => setAnswer(meetsCurrentChallenge(result) ? "Target met. Explain why increasing resistance reduces current at fixed voltage." : "Not yet. Use I = V/R and check the switch state.")} style={{ minHeight: 44 }}>Check challenge</button>
    <p role="status">{answer}</p>
    <p>Experiment results do not change lesson completion. <a href="/calculate">Open the calculators</a>.</p>
  </section>;
}

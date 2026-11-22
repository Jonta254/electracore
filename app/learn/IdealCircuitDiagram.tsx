export default function IdealCircuitDiagram({ closed, valid, voltage, resistance }: { closed: boolean; valid: boolean; voltage: number; resistance: number }) {
  const state = !valid ? "Inputs invalid; simulation paused" : closed ? "Closed path: current flows through the resistor" : "Open switch: no steady-state current";
  return <figure style={{ marginBlock: "1rem" }}>
    <svg viewBox="0 0 520 245" role="img" aria-label={`Ideal source, switch and resistor in one loop. ${state}.`} style={{ width: "100%", maxWidth: 700 }}>
      <g fill="none" stroke={valid && closed ? "#00d4ff" : "#a6a6b8"} strokeWidth="4" strokeLinejoin="round">
        <path d="M90 100V55H215M270 55H420V100M420 155V200H90V150" />
        <path d={closed ? "M215 55H270" : "M215 55L265 25"} />
        <circle cx="215" cy="55" r="4" /><circle cx="270" cy="55" r="4" />
        <path d="M70 100H110M78 120H102M90 120V150" />
        <rect x="400" y="100" width="40" height="55" />
      </g>
      <g fill="currentColor" fontSize="15" fontFamily="sans-serif">
        <text x="30" y="98">+</text><text x="30" y="126">−</text>
        <text x="90" y="177" textAnchor="middle">{valid ? `${voltage} V` : "Source"}</text>
        <text x="455" y="125" textAnchor="middle">R</text>
        <text x="420" y="180" textAnchor="middle">{valid ? `${resistance} Ω` : "Load"}</text>
        <text x="245" y="86" textAnchor="middle">{closed ? "Closed switch" : "Open switch"}</text>
        <text x="260" y="235" textAnchor="middle">{!valid ? "Check inputs" : closed ? "Conventional current → along top wire" : "Broken path: I = 0 A"}</text>
      </g>
    </svg>
    <figcaption>{state}. The drawing shows topology; it does not show component size or installation wiring.</figcaption>
  </figure>;
}

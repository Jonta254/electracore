export default function LiveTopology({ parallel, voltage, r1, r2 }: { parallel:boolean; voltage:number; r1:number; r2:number }) {
  return <svg className="lab-topology" viewBox="0 0 600 290" role="img" aria-label={`Two resistors ${parallel?"in parallel, each across the source":"in one series loop"}. Source ${voltage} volts; R1 ${r1} ohms; R2 ${r2} ohms.`}>
    <g fill="none" stroke="var(--lab-accent)" strokeWidth="3" strokeLinejoin="round">
      <path d="M85 105V55H230M85 155V235H510V55H390"/><circle cx="85" cy="130" r="25"/>
      {parallel?<><path d="M230 55H275M345 55H390M230 55V155H275M345 155H390V55"/><rect x="275" y="40" width="70" height="30" rx="3"/><rect x="275" y="140" width="70" height="30" rx="3"/></>:<><path d="M230 55H240M300 55H330M390 55H390"/><rect x="240" y="40" width="60" height="30" rx="3"/><rect x="330" y="40" width="60" height="30" rx="3"/></>}
      <path d="M75 130H95M85 120V140"/>
    </g>
    <g fill="currentColor" fontFamily="sans-serif" fontSize="16"><text x="85" y="183" textAnchor="middle">{voltage} V</text><text x={parallel?310:270} y="27" textAnchor="middle">R₁ {r1} Ω</text><text x={parallel?310:360} y={parallel?197:104} textAnchor="middle">R₂ {r2} Ω</text><text x="300" y="273" textAnchor="middle">{parallel?"Same voltage · two branch currents":"Same current · two voltage drops"}</text></g>
  </svg>;
}

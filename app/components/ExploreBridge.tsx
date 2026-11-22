"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ExploreBridge(){const path=usePathname();
  const isTool=path.startsWith("/calculate")||path.startsWith("/design");
  if(!isTool&&!path.startsWith("/guides"))return null;
  return <section className="explore-bridge" aria-label="Continue exploring"><div><p className="studio-kicker">CONNECT THE DOTS</p><h2>{isTool?"A result is just the beginning.":"Turn the reference into understanding."}</h2><p>Explore the relationship behind the numbers, then return to your work.</p></div><div><Link href={isTool?`/labs/${path.startsWith("/design")?"cable-sizing":"electrical-fundamentals"}`:"/labs"}>Try a related lab ↗</Link><Link href="/learn">Browse the courses →</Link></div></section>;
}

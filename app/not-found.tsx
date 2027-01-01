import Link from "next/link";

export default function NotFound() {
  return (
    <main className="route-state">
      <p className="section-label">404 · Open circuit</p>
      <h1>That page is not connected.</h1>
      <p>Check the address or return to ElectraCore's learning and calculation tools.</p>
      <div className="route-state-actions">
        <Link className="btn-primary" href="/">Return home</Link>
        <Link href="/learn">Browse courses</Link>
        <Link href="/calculate">Open calculators</Link>
      </div>
    </main>
  );
}

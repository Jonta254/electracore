"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="route-state">
      <div role="alert">
        <h1>ElectraCore could not display this page.</h1>
        <p>Try loading this view again, or open a different workspace. This recovery screen does not clear your browser records.</p>
      </div>
      <div className="route-state-actions">
        <button className="btn-primary" type="button" onClick={reset}>Try again</button>
        <Link href="/learn">Learning workspace</Link>
        <Link href="/calculate">Calculators</Link>
        <Link href="/">Home</Link>
      </div>
    </main>
  );
}


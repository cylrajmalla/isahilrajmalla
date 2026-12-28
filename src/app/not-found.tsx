import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
      <BrandMark
        size={88}
        alt="Illustrated portrait of Sahil Raj Malla"
        className="ring-1 ring-[#C7A15A]/40"
      />
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#C7A15A]">404</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-white md:text-5xl">
        This page could not be found
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-zinc-300">
        The page you requested is unavailable. Return to the portfolio or download the current CV.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-gold">
          Back to portfolio
        </Link>
        <a href="/Sahil-Raj-Malla-CV.pdf" download="Sahil-Raj-Malla-CV.pdf" className="btn btn-ghost">
          Download CV
        </a>
      </div>
    </main>
  );
}

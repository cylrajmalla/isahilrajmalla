import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080807]/80">
      <Reveal>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <BrandMark size={64} alt="Illustrated portrait of Sahil Raj Malla" className="ring-1 ring-[#C7A15A]/35" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#D9BC73]">
                {profile.name}
              </p>
              <p className="mt-3 max-w-md text-sm text-zinc-400">{profile.headline}</p>
              <a
                href={`mailto:${profile.contact.email}`}
                className="mt-3 inline-flex min-h-11 items-center text-sm text-[#F4E6B3] hover:text-[#F8E7B8]"
              >
                {profile.contact.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-300">
            {profile.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center transition hover:text-[#F4E6B3]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.resume.href}
              download={profile.resume.downloadName}
              className="inline-flex min-h-11 items-center transition hover:text-[#F4E6B3]"
            >
              Download CV
            </a>
          </div>
        </div>

        <p className="mt-10 text-sm text-zinc-500">
          © 2026 {profile.name}. Built for people, culture and business leadership.
        </p>
      </div>
      </Reveal>
    </footer>
  );
}

import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080807]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <BrandMark size={64} alt="Illustrated portrait of Sahil Raj Malla" className="ring-1 ring-[#C7A15A]/35" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#D9BC73]">
                {profile.name}
              </p>
              <p className="mt-3 max-w-md text-sm text-zinc-400">{profile.headline}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
            {profile.navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[#F4E6B3]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-10 text-sm text-zinc-500">
          © 2026 {profile.name}. Built for people, culture and business leadership.
        </p>
      </div>
    </footer>
  );
}

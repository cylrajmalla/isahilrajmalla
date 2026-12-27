import { BrandMark } from "@/components/brand-mark";
import { TiltCard } from "@/components/tilt-card";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.85fr]">
        <div>
          <p className="hero-kicker text-xs font-semibold uppercase tracking-[0.32em] text-[#D9BC73]">
            {profile.subheadline}
          </p>
          <h1 className="hero-title mt-6 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
            <span>{profile.name}</span>
          </h1>
          <p className="hero-role mt-5 text-xl font-medium text-[#E7D7A3] sm:text-2xl">
            {profile.headline}
          </p>
          <p className="hero-copy mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            {profile.intro}
          </p>
          <p className="hero-copy mt-4 max-w-2xl text-base leading-7 text-zinc-400">
            {profile.overview}
          </p>

          <div className="hero-actions mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#journey" className="btn btn-gold">
              Explore My Journey
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Connect on LinkedIn
            </a>
          </div>

          <div className="hero-socials mt-8 flex flex-wrap items-center gap-5 text-sm text-zinc-300">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="transition hover:text-[#F4E6B3]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-panel">
          <TiltCard>
            <div className="lift-card panel shine-border relative overflow-hidden rounded-[2rem] p-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="monogram-frame">
                  <BrandMark size={92} className="rounded-2xl" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9BC73]">
                  Executive Profile
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-[#0d0c0b] p-6">
                <div className="space-y-5 text-sm text-zinc-300">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span>Focus</span>
                    <span className="font-medium text-white">People & Business</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span>Experience</span>
                    <span className="font-medium text-white">7+ years</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span>Leadership</span>
                    <span className="font-medium text-white">HR + Entrepreneurship</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Location</span>
                    <span className="font-medium text-white">Kathmandu, Nepal</span>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

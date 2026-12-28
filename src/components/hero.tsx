import { BrandMark } from "@/components/brand-mark";
import { TiltCard } from "@/components/tilt-card";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
      <div className="hero-grid grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="hero-identity">
          <p className="hero-kicker text-xs font-semibold uppercase tracking-[0.32em] text-[#D9BC73]">
            {profile.subheadline}
          </p>
          <h1 className="hero-title mt-6 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
            {profile.name.split(" ").map((word, index) => (
              <span key={word} className="hero-word" style={{ animationDelay: `${0.12 + index * 0.12}s` }}>
                {word}
              </span>
            ))}
          </h1>
          <span className="hero-rule" aria-hidden="true" />
          <p className="hero-role mt-5 text-xl font-medium text-[#E7D7A3] sm:text-2xl">
            {profile.headline}
          </p>
        </div>

        <div className="hero-panel">
          <TiltCard>
            <div className="portrait-showcase">
              <div className="portrait-glow" aria-hidden="true" />
              <BrandMark
                size={512}
                priority
                alt="Illustrated portrait of Sahil Raj Malla"
                className="portrait-hero-image"
              />
            </div>
          </TiltCard>

          <div className="hero-profile lift-card panel mt-6 rounded-[1.6rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9BC73]">
              Executive Profile
            </p>
            <dl className="mt-5 space-y-4 text-sm text-zinc-300">
              <div className="hero-profile-row flex items-center justify-between border-b border-white/10 pb-3">
                <dt>Focus</dt>
                <dd className="font-medium text-white">People & Business</dd>
              </div>
              <div className="hero-profile-row flex items-center justify-between border-b border-white/10 pb-3">
                <dt>Experience</dt>
                <dd className="font-medium text-white">7+ years</dd>
              </div>
              <div className="hero-profile-row flex items-center justify-between border-b border-white/10 pb-3">
                <dt>Leadership</dt>
                <dd className="font-medium text-white">HR + Pioneering</dd>
              </div>
              <div className="hero-profile-row flex items-center justify-between">
                <dt>Location</dt>
                <dd className="font-medium text-white">Kathmandu, Nepal</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="hero-details">
          <p className="hero-copy max-w-2xl text-lg leading-8 text-zinc-300">
            {profile.intro}
          </p>
          <p className="hero-copy mt-4 max-w-2xl text-base leading-7 text-zinc-400">
            {profile.overview}
          </p>

          <div className="hero-actions mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href="#journey" className="btn btn-gold">
              Explore My Journey
            </a>
            <a
              href={profile.resume.href}
              download={profile.resume.downloadName}
              className="btn btn-ghost"
            >
              Download CV
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Connect on LinkedIn
            </a>
          </div>

          <div className="hero-socials mt-8 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="social-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

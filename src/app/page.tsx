import { AchievementStats } from "@/components/achievement-stats";
import { AmbientBackground } from "@/components/ambient-background";
import { BrandMark } from "@/components/brand-mark";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { ScrollProgress } from "@/components/scroll-progress";
import { SectionHeading } from "@/components/section-heading";
import { SkillsGrid } from "@/components/skills-grid";
import { VentureCard } from "@/components/venture-card";
import { profile } from "@/data/profile";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sahil Raj Malla",
  jobTitle: "HR Leader, People & Culture, Talent Acquisition, Entrepreneur",
  description:
    "HR leader and entrepreneur specializing in talent acquisition, people operations, employee experience, organizational development and business leadership.",
  url: "https://www.sahilrajmalla.com.np",
  image: "https://www.sahilrajmalla.com.np/portrait.png",
  email: "mailto:sahilrajmalla@gmail.com",
  telephone: "+977-9801260669",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "Nepal",
  },
  sameAs: [
    "https://www.linkedin.com/in/sahilrajmalla/",
    "https://github.com/cylrajmalla",
    "https://www.goodasgoldtech.com",
    "https://www.laskus.ai",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="site-shell text-white">
        <AmbientBackground />
        <ScrollProgress />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />

        <main id="home">
          <div id="main-content">
            <Hero />
          </div>

          <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="About"
                title="People. Business. Leadership."
                description="Sahil brings a rare perspective to modern organizations: he understands talent, culture, and the commercial realities behind growth."
              />
            </Reveal>

            <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal>
                <div className="lift-card panel rounded-3xl p-8">
                  <p className="text-lg leading-8 text-zinc-200">{profile.summary}</p>
                  <p className="mt-6 text-xl font-medium leading-8 text-[#F4E6B3]">
                    He understands the employee, the organization, and the business owner.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="lift-card rounded-3xl border border-[#C7A15A]/20 bg-[#11100e] p-8">
                  <div className="mb-6 flex justify-center lg:justify-start">
                    <BrandMark
                      size={112}
                      alt="Illustrated portrait of Sahil Raj Malla"
                      className="ring-1 ring-[#C7A15A]/35"
                    />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C7A15A]">
                    Positioning
                  </p>
                  <p className="mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em] text-white">
                    People and business leader at the intersection of HR, technology, and entrepreneurship.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="journey" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Professional Journey"
                title="Leadership shaped by people, process, and business reality."
                description="From recruitment and HR operations to leadership and venture-building, each chapter has strengthened his ability to lead teams and organizations with clarity."
              />
            </Reveal>

            <div className="mt-12">
              <ExperienceTimeline items={profile.experiences} />
            </div>
          </section>

          <section id="hr-leadership" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="HR Leadership Expertise"
                title="Operational depth, people strategy, and hiring leadership."
              />
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {profile.expertise.map((group, index) => (
                <Reveal key={group.title} delay={index * 70}>
                  <div className="lift-card panel h-full rounded-3xl p-6">
                    <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-300">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#C7A15A]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Career Timeline"
                title="Earlier foundations and long-term growth."
              />
            </Reveal>

            <div className="mt-12">
              <ExperienceTimeline items={profile.earlierExperience} compact />
            </div>
          </section>

          <section id="entrepreneurship" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Entrepreneurship"
                title="Beyond HR: Building Businesses as a Pioneer"
                description="My entrepreneurial journey has allowed me to experience organizations from the other side of the table — as a founder, business owner, co-founder and advisor. I have taken a pioneer mindset, building ideas with strategy, commercial thinking and execution while learning how teams form around vision. These experiences have strengthened my understanding of leadership, risk and long-term business building."
              />
            </Reveal>

            <div className="mt-12 space-y-8">
              {profile.entrepreneurship.map((item, index) => (
                <Reveal key={`${item.company}-${item.role}`} delay={index * 60}>
                  <article className="lift-card panel rounded-3xl p-6 md:p-8">
                    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C7A15A]">
                          {item.company}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">{item.role}</h3>
                      </div>
                      <div className="text-sm text-zinc-300">
                        <p>{item.period}</p>
                        {item.location ? <p className="mt-1">{item.location}</p> : null}
                      </div>
                    </div>
                    <p className="mt-5 text-base leading-7 text-zinc-300">{item.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="gold-chip rounded-full px-3 py-1.5 text-xs">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Selected Ventures"
                title="A portfolio of ideas, ventures, and business context."
              />
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {profile.ventures.map((venture, index) => (
                <Reveal key={venture.name} delay={index * 70}>
                  <VentureCard venture={venture} />
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Leadership Philosophy" title="How I Lead" />
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {profile.philosophy.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <div className="lift-card panel h-full rounded-3xl p-6">
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-4 text-base leading-7 text-zinc-300">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-10 rounded-3xl border border-[#C7A15A]/30 bg-[#11100e] p-8 text-lg leading-8 text-zinc-200">
                My approach combines empathy with accountability, strategic thinking with execution, and people management with business understanding.
              </div>
            </Reveal>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Career Differentiator" title="The Advantage of Seeing Both Sides" />
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_180px_1fr] lg:items-center">
              <Reveal>
                <div className="lift-card panel rounded-3xl p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C7A15A]">
                    HR Leader
                  </p>
                  <ul className="mt-5 space-y-3 text-lg text-zinc-200">
                    {profile.differentiator.hr.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="flex items-center justify-center">
                  <div className="rounded-full border border-[#C7A15A]/60 bg-[#C7A15A]/10 px-6 py-4 text-center text-xl font-semibold text-[#F4E6B3]">
                    Sahil Raj Malla
                  </div>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="lift-card panel rounded-3xl p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C7A15A]">
                    Entrepreneur
                  </p>
                  <ul className="mt-5 space-y-3 text-lg text-zinc-200">
                    {profile.differentiator.entrepreneur.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal>
              <p className="mx-auto mt-10 max-w-3xl text-center text-lg leading-8 text-zinc-300">
                I bring an uncommon combination of people leadership and entrepreneurial perspective to organizational challenges.
              </p>
            </Reveal>
          </section>

          <section id="expertise" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Skills & Tools"
                title="Technology and operational capability built for modern HR and business leadership."
              />
            </Reveal>

            <div className="mt-12">
              <SkillsGrid groups={profile.skills} />
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Education" title="Learning across business, technology, and management." />
            </Reveal>

            <div className="mt-12 space-y-6">
              {profile.education.map((item, index) => (
                <Reveal key={`${item.institution}-${item.period}`} delay={index * 60}>
                  <div className="lift-card panel rounded-3xl p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C7A15A]">
                          {item.institution}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{item.program}</h3>
                        {item.note ? <p className="mt-3 text-sm text-zinc-400">{item.note}</p> : null}
                      </div>
                      <p className="text-sm text-zinc-300">{item.period}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading eyebrow="Certification" title="Advanced Search Engine Optimization" />
              <div className="lift-card panel mt-10 max-w-xl rounded-3xl p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C7A15A]">
                  Certification
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {profile.certifications[0]?.title}
                </h3>
              </div>
            </Reveal>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Featured Achievements"
                title="Measured impact, grounded in the information available."
              />
            </Reveal>

            <div className="mt-12">
              <Reveal>
                <AchievementStats items={profile.achievements} />
              </Reveal>
            </div>
          </section>

          <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <div className="rounded-[2rem] border border-[#C7A15A]/20 bg-gradient-to-br from-[#141210] to-[#0d0c0b] p-8 md:p-12">
                <SectionHeading
                  eyebrow="Contact"
                  title="Let's Build What's Next"
                  description="Whether you're looking for an experienced HR leader, a talent acquisition partner, a people strategy professional, or a business conversation, I'd be glad to connect."
                />

                <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="space-y-5 text-base text-zinc-200">
                    <p>
                      <span className="font-medium text-white">Email:</span>{" "}
                      <a href={`mailto:${profile.contact.email}`} className="text-[#F4E6B3] hover:text-[#F8E7B8]">
                        {profile.contact.email}
                      </a>
                    </p>
                    <p>
                      <span className="font-medium text-white">LinkedIn:</span>{" "}
                      <a
                        href={profile.contact.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#F4E6B3] hover:text-[#F8E7B8]"
                      >
                        {profile.contact.linkedin}
                      </a>
                    </p>
                    <p>
                      <span className="font-medium text-white">GitHub:</span>{" "}
                      <a
                        href={profile.contact.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#F4E6B3] hover:text-[#F8E7B8]"
                      >
                        {profile.contact.github}
                      </a>
                    </p>
                    <p>
                      <span className="font-medium text-white">Website:</span>{" "}
                      <a
                        href={profile.contact.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#F4E6B3] hover:text-[#F8E7B8]"
                      >
                        {profile.contact.website}
                      </a>
                    </p>
                    <p>
                      <span className="font-medium text-white">Phone:</span> {profile.contact.phone}
                    </p>
                    <p>
                      <span className="font-medium text-white">Location:</span> {profile.contact.location}
                    </p>
                  </div>

                  <div className="space-y-5 text-base text-zinc-200">
                    <p className="font-medium text-white">Entrepreneurial websites</p>
                    <div className="space-y-3">
                      <a
                        href={profile.contact.goodAsGold}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#F4E6B3] hover:text-[#F8E7B8]"
                      >
                        {profile.contact.goodAsGold}
                      </a>
                      <a
                        href={profile.contact.laskus}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#F4E6B3] hover:text-[#F8E7B8]"
                      >
                        {profile.contact.laskus}
                      </a>
                    </div>
                    <a href="/resume.pdf" className="btn btn-ghost mt-6">
                      Download Résumé
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

import { Reveal } from "@/components/reveal";
import type { ExperienceItem } from "@/data/profile";

type ExperienceTimelineProps = {
  items: ExperienceItem[];
  title?: string;
  compact?: boolean;
};

export function ExperienceTimeline({ items, title, compact = false }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      <div className="timeline-line absolute left-3 top-2 h-[calc(100%-1rem)] w-px md:left-1/2" />

      <div className="space-y-8">
        {items.map((item, index) => {
          const alignRight = index % 2 === 1;
          return (
            <Reveal key={`${item.company}-${item.role}-${item.period}`} delay={index * 80}>
            <article
              className="relative pl-12 md:pl-0"
            >
              <div className="timeline-dot absolute left-0 top-3 flex h-6 w-6 items-center justify-center rounded-full border border-[#C7A15A] bg-[#121212] md:left-1/2 md:-translate-x-1/2" />

              <div
                className={`md:w-[calc(50%-2rem)] ${
                  alignRight ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <div className={`lift-card panel rounded-2xl p-5 md:p-6 ${compact ? "md:p-5" : ""}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A15A]">
                        {item.company}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{item.role}</h3>
                    </div>
                    <div className="text-sm text-zinc-300">
                      <p>{item.period}</p>
                      {item.location ? <p className="mt-1">{item.location}</p> : null}
                    </div>
                  </div>

                  <p className="mt-4 text-base leading-7 text-zinc-300">{item.summary}</p>

                  {item.highlights.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="gold-chip rounded-full px-3 py-1.5 text-xs"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </article>
            </Reveal>
          );
        })}
      </div>

      {title ? <h3 className="sr-only">{title}</h3> : null}
    </div>
  );
}

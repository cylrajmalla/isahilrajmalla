import { Reveal } from "@/components/reveal";
import type { ExperienceItem } from "@/data/profile";

type ExperienceTimelineProps = {
  items: ExperienceItem[];
  compact?: boolean;
};

export function ExperienceTimeline({ items, compact = false }: ExperienceTimelineProps) {
  return (
    <ol className="timeline">
      {items.map((item, index) => (
        <li key={`${item.company}-${item.role}-${item.period}`} className="timeline-item">
          <Reveal delay={index * 70}>
            <article className={`timeline-card lift-card panel ${compact ? "is-compact" : ""}`}>
              <div className="timeline-meta">
                <p className="timeline-period">{item.period}</p>
                {item.location ? <p className="timeline-location">{item.location}</p> : null}
              </div>

              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot" />
              </div>

              <div className="timeline-body">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A15A]">
                  {item.company}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{item.role}</h3>
                <p className="mt-4 text-base leading-7 text-zinc-300">{item.summary}</p>

                {item.highlights.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="gold-chip rounded-full px-3 py-1.5 text-xs">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type Achievement = {
  value: string;
  label: string;
};

type AchievementStatsProps = {
  items: Achievement[];
};

function AnimatedValue({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^(\d+)(\+)?$/);
    if (!match) return;
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1]);
    const suffix = match[2] ?? "";
    let frame = 0;
    let start: number | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setDisplay(`0${suffix}`);

        const tick = (timestamp: number) => {
          if (start === null) start = timestamp;
          const progress = Math.min((timestamp - start) / 1100, 1);
          const eased = 1 - (1 - progress) ** 3;
          setDisplay(`${Math.round(target * eased)}${suffix}`);
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          }
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div ref={ref} className="stat-value text-4xl font-semibold tracking-[-0.06em] md:text-5xl">
      {display}
    </div>
  );
}

export function AchievementStats({ items }: AchievementStatsProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="stat-card lift-card panel rounded-2xl p-6 text-center"
        >
          <AnimatedValue value={item.value} />
          <p className="mt-3 text-sm leading-6 text-zinc-300">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

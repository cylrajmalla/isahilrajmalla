"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealVariant = "up" | "left" | "right" | "scale";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
};

export function Reveal({ children, className = "", delay = 0, variant = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      node.classList.add("is-visible");
      return;
    }

    const show = () => node.classList.add("is-visible");
    const rect = node.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    if (alreadyVisible) {
      show();
      return;
    }

    node.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px 10% 0px" },
    );

    observer.observe(node);

    const fallback = window.setTimeout(() => {
      const current = node.getBoundingClientRect();
      if (current.top < window.innerHeight + 120 && current.bottom > -40) {
        show();
      }
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const style = delay ? ({ transitionDelay: `${delay}ms` } as CSSProperties) : undefined;

  return (
    <div ref={ref} className={`reveal reveal-${variant} ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}

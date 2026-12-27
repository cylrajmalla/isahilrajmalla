"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { profile } from "@/data/profile";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = profile.navItems.map((item) => item.href.replace("#", ""));

    const updateActive = () => {
      let current = "#home";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= 140) {
          current = `#${id}`;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav-shell ${scrolled ? "is-scrolled" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <BrandMark size={42} className="ring-1 ring-[#C7A15A]/40" />
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white sm:text-sm">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {profile.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link text-sm ${active === item.href ? "is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#contact" className="btn btn-ghost px-5 py-2.5 text-sm">
            Let&apos;s Connect
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="mobile-panel border-t border-white/10 bg-[#0b0a09]/95 px-4 py-5 lg:hidden">
          <div className="mb-4 flex items-center gap-3 px-3">
            <BrandMark size={52} alt="Illustrated portrait of Sahil Raj Malla" className="ring-1 ring-[#C7A15A]/40" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white">{profile.name}</p>
              <p className="mt-1 text-xs text-zinc-400">{profile.headline}</p>
            </div>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {profile.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-3 py-3 text-base text-zinc-200 transition hover:bg-white/5 hover:text-[#F4E6B3]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="#contact"
              className="btn btn-gold mt-2"
              onClick={() => setOpen(false)}
            >
              Let&apos;s Connect
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

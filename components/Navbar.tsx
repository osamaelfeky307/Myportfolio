"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PERSONAL } from "@/lib/data";
import { Download, LayoutGrid, Briefcase, User, BookOpen, Mail } from "lucide-react";

const NAV_LINKS = [
  { label: "Work",       href: "#work",       icon: LayoutGrid },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "About",      href: "#about",      icon: User },
  { label: "Skills",     href: "#skills",     icon: BookOpen },
  { label: "Contact",    href: "#contact",    icon: Mail },
];

const SECTION_IDS = ["home", ...NAV_LINKS.map((l) => l.href.slice(1)), "education"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "education" ? "skills" : e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* ── Top bar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-bg/95 backdrop-blur-sm border-b border-fg" : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="container-x h-16 md:h-[72px] flex items-center justify-between gap-6">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go("#home"); }}
            className="relative h-9 w-36 md:h-10 md:w-44 shrink-0"
            aria-label="Osama Othman — home"
          >
            <Image src="/logos/OsamaElfekyLogo.png" alt="Osama Othman" fill className="object-contain object-left" priority />
          </a>

          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = active === href.slice(1);
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); go(href); }}
                    className={`kicker !text-[0.7rem] py-1 border-b-2 transition-colors ${
                      isActive ? "!text-fg border-accent" : "border-transparent hover:!text-fg"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={PERSONAL.cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-box btn-box-accent !py-2.5 !px-4 shrink-0"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>
        </nav>
      </header>

      {/* ── Mobile bottom bar (flat, edge to edge) ── */}
      <nav
        aria-label="Section navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-bg/95 backdrop-blur-sm border-t border-fg pb-safe"
      >
        <ul className="grid grid-cols-5">
          {NAV_LINKS.map(({ label, href, icon: Icon }) => {
            const isActive = active === href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => { e.preventDefault(); go(href); }}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 h-14 transition-colors ${
                    isActive ? "text-accent" : "text-fg-3"
                  }`}
                >
                  <span
                    className={`absolute top-0 inset-x-3 h-[2px] bg-accent transition-transform duration-300 origin-center ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <Icon size={17} strokeWidth={1.8} />
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.1em]">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

"use client";

import Image from "next/image";
import { PERSONAL } from "@/lib/data";

const NAV = [
  { label: "Work",       href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Education",  href: "#education" },
  { label: "Contact",    href: "#contact" },
];

const SOCIALS = [
  { href: PERSONAL.linkedin, label: "LinkedIn" },
  { href: PERSONAL.github,   label: "GitHub" },
  { href: PERSONAL.whatsapp, label: "WhatsApp" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    // Extra bottom padding on mobile keeps content clear of the fixed nav bar
    <footer className="pt-14 pb-24 md:pb-10">
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-fg">
          <div className="md:col-span-5">
            <div className="relative h-14 w-56">
              <Image src="/logos/OsamaElfekyLogo.png" alt="Osama Elfeky signature" fill className="object-contain object-left" />
            </div>
            <p className="mt-3 font-serif italic text-fg-3">{PERSONAL.title}</p>
          </div>

          <nav className="md:col-span-4">
            <div className="kicker !text-fg mb-3">Contents</div>
            <ul className="grid grid-cols-2 gap-y-2">
              {NAV.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} onClick={(e) => { e.preventDefault(); go(href); }} className="text-sm text-fg-2 hover:text-accent transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <div className="kicker !text-fg mb-3">Elsewhere</div>
            <ul className="flex flex-col gap-2">
              {SOCIALS.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-fg-2 hover:text-accent transition-colors">
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row justify-between gap-3 kicker">
          <span>&copy; {year} Osama Elfeky.</span>
          <span>Designed &amp; Built with Precision.</span>
          <button onClick={() => go("#home")} className="text-left sm:text-right hover:!text-accent transition-colors">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

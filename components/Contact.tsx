"use client";

import { useState } from "react";
import { PERSONAL } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";

const SOCIALS = [
  { href: PERSONAL.linkedin, label: "LinkedIn" },
  { href: PERSONAL.github,   label: "GitHub" },
  { href: PERSONAL.whatsapp, label: "WhatsApp" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PERSONAL.email}`;
    }
  };

  return (
    <section id="contact" className="bg-accent text-white">
      <div className="container-x py-20 md:py-28">
        <FadeIn>
          <div className="border-t-2 border-white pt-2.5 flex items-baseline justify-between kicker !text-white">
            <span>No. 06</span>
            <span className="text-white/75">Get in Touch</span>
          </div>

          <div className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="block font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter leading-[0.9] hover:opacity-85 transition-opacity"
              >
                Say Hello.
              </a>
              <p className="mt-6 font-serif italic text-xl md:text-2xl text-white/90 max-w-lg leading-snug">
                Open to remote software engineering roles, freelance projects and healthcare-AI collaborations.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="kicker !text-white/75 mb-2">Write to</div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white pb-3">
                <a href={`mailto:${PERSONAL.email}`} className="font-mono text-base md:text-lg break-all hover:underline underline-offset-4">
                  {PERSONAL.email}
                </a>
                <button onClick={copy} className="kicker !text-white shrink-0 hover:underline underline-offset-4">
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              <div className="kicker !text-white/75 mt-8 mb-2">Elsewhere</div>
              <ul className="border-t border-white/40">
                {SOCIALS.map(({ href, label }) => (
                  <li key={label} className="border-b border-white/40">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3 font-serif text-xl"
                    >
                      {label}
                      <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

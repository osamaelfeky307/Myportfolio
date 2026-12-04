"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PERSONAL, STATS } from "@/lib/data";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const SOCIALS = [
  { href: PERSONAL.linkedin, label: "LinkedIn" },
  { href: PERSONAL.github,   label: "GitHub" },
  { href: PERSONAL.whatsapp, label: "WhatsApp" },
];

const CONTENTS = [
  { no: "01", label: "Selected Work", href: "#work" },
  { no: "02", label: "Experience",    href: "#experience" },
  { no: "03", label: "About",         href: "#about" },
  { no: "04", label: "Expertise",     href: "#skills" },
  { no: "05", label: "Education",     href: "#education" },
  { no: "06", label: "Get in Touch",  href: "#contact" },
];

export default function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <section id="home" className="pt-20 md:pt-28 pb-14 md:pb-20">
      <div className="container-x">

        {/* ── Masthead strip ── */}
        <motion.div
          className="border-y border-fg py-2 flex items-center justify-between gap-4 kicker !text-fg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease }}
        >
          <span><span className="hidden sm:inline">Portfolio · </span>Vol. {year}</span>
          <span className="hidden sm:inline text-fg-3">{PERSONAL.location}</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent" />
            Available for work
          </span>
        </motion.div>

        <div className="mt-8 md:mt-12 grid md:grid-cols-12 gap-8 md:gap-10 lg:gap-14">

          {/* ── Cover story ── */}
          <motion.div
            className="md:col-span-7 md:order-2 flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            <span className="kicker !text-accent">00 — Introduction</span>

            <h1 className="mt-4 font-serif font-bold tracking-tight text-fg leading-[0.9] text-[3.6rem] sm:text-7xl lg:text-[6.5rem]">
              Osama<br />Elfeky<span className="text-accent">.</span>
            </h1>
            <p className="mt-4 kicker">Osama Fayez Abdelkhalik Attia Othman</p>

            <div className="mt-8 border-t border-border pt-6">
              <p className="font-serif italic text-2xl md:text-3xl text-fg leading-tight">
                Software Engineer &amp; Medical Informatics.
              </p>
              <p className="mt-4 text-base md:text-lg text-fg-2 leading-relaxed max-w-xl">
                {PERSONAL.tagline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={() => go("#work")} className="btn-box btn-box-accent group">
                Selected Work
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => go("#contact")} className="btn-box">
                Get in Touch
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-2">
              {SOCIALS.map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link-u">
                  {label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>

            {/* In this issue */}
            <nav className="hidden md:block mt-auto pt-10" aria-label="Contents">
              <div className="kicker !text-fg border-b border-fg pb-2 mb-1">In this issue</div>
              <ol className="grid grid-cols-2 gap-x-8">
                {CONTENTS.map(({ no, label, href }) => (
                  <li key={no}>
                    <a
                      href={href}
                      onClick={(e) => { e.preventDefault(); go(href); }}
                      className="group flex items-baseline gap-3 py-2 border-b border-border text-sm"
                    >
                      <span className="font-mono text-[0.7rem] text-fg-3 group-hover:text-accent">{no}</span>
                      <span className="font-serif text-base text-fg group-hover:text-accent transition-colors">{label}</span>
                      <span className="flex-1 border-b border-dotted border-fg-3/40 translate-y-[-3px]" />
                      <ArrowRight size={12} className="text-fg-3 group-hover:text-accent" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </motion.div>

          {/* ── Cover photo ── */}
          <motion.figure
            className="md:col-span-5 md:order-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.25 }}
          >
            <div className="group relative aspect-[4/5] overflow-hidden bg-surface">
              <Image
                src="/profile.jpg"
                alt="Osama Elfeky"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-700"
                priority
              />
            </div>
            <figcaption className="fig-caption mt-3 pt-2 border-t border-border">
              <b>Fig. 1</b>Osama Elfeky — {PERSONAL.location}.
            </figcaption>
          </motion.figure>
        </div>

        {/* ── By the numbers ── */}
        <motion.div
          className="mt-12 md:mt-16 border-t-2 border-fg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.45 }}
        >
          <div className="grid sm:grid-cols-3 sm:divide-x divide-border">
            {STATS.map((stat) => (
              <div key={stat.label} className="py-5 sm:px-6 first:sm:pl-0 border-b sm:border-b-0 border-border">
                <div className="kicker">{stat.label}</div>
                <div className="mt-2 font-serif text-3xl font-bold text-fg leading-tight">{stat.value}</div>
                <div className="mt-1 font-serif italic text-fg-3">{stat.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

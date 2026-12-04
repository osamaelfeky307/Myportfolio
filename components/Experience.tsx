"use client";

import { EXPERIENCE, ExperienceEntry } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import FadeIn from "./FadeIn";
import Carousel from "./Carousel";
import SectionHeader from "./SectionHeader";

const SHORT: Record<string, string> = {
  leadership: "Leadership",
  "swe-it": "Engineering",
  volunteering: "Community",
  international: "International",
};

// Highlight numbers in bullet text
const HighlightNumbers = ({ text }: { text: string }) => (
  <>
    {text.split(/(\d+)/).map((part, i) =>
      /\d+/.test(part) ? <strong key={i} className="text-accent font-semibold">{part}</strong> : part
    )}
  </>
);

function Logo({ src, alt }: { src: string; alt: string }) {
  return (
    // Fixed height, natural width: square logos stay square, wide lockups stay legible
    <span className="h-8 min-w-8 shrink-0 border border-border bg-white flex items-center justify-center p-1">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-auto max-w-[96px] object-contain" />
    </span>
  );
}

function Entry({
  entry,
  isOpen,
  onToggle,
}: {
  entry: ExperienceEntry;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !ref.current) return;
    const t = setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 72 || top > window.innerHeight * 0.5) {
        window.scrollTo({ top: top + window.scrollY - 88, behavior: "smooth" });
      }
    }, 380);
    return () => clearTimeout(t);
  }, [isOpen]);

  return (
    <div ref={ref} className="border-b border-border">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group w-full text-left py-6 md:py-8 grid grid-cols-[1fr_auto] md:grid-cols-12 gap-x-4 md:gap-x-8 gap-y-2 items-start"
      >
        <span className={`md:col-span-3 font-mono text-xs pt-1 transition-colors ${isOpen ? "text-accent" : "text-fg-3"}`}>
          {entry.period}
        </span>

        <span className="col-start-1 md:col-start-auto md:col-span-7 flex flex-col gap-2">
          <span className="font-serif text-2xl md:text-3xl font-bold text-fg leading-tight group-hover:text-accent transition-colors">
            {entry.role}
          </span>
          <span className="flex items-center gap-2.5">
            {entry.logo && <Logo src={entry.logo} alt={`${entry.org} logo`} />}
            {entry.secondaryLogo && (
              <span className="hidden sm:inline-flex"><Logo src={entry.secondaryLogo} alt="Partner logo" /></span>
            )}
            <span className="font-serif italic text-fg-2 text-base md:text-lg leading-snug">{entry.org}</span>
          </span>
        </span>

        <span className="row-start-1 col-start-2 md:row-start-auto md:col-start-auto md:col-span-2 justify-self-end kicker !text-fg pt-1 flex items-center gap-2">
          <span className="hidden sm:inline">{isOpen ? "Close" : "Read"}</span>
          <span className={`inline-block w-4 text-center text-base leading-none transition-transform duration-300 ${isOpen ? "rotate-45 text-accent" : ""}`}>+</span>
        </span>
      </button>

      <div
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="md:grid md:grid-cols-12 md:gap-x-8 pb-8 md:pb-10">
            <div className="md:col-start-4 md:col-span-9">
              {entry.logoBanner && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={entry.logoBanner}
                  alt={`${entry.org} logo`}
                  className="h-24 md:h-32 w-auto max-w-full object-contain mb-8 bg-white border border-border p-3 md:p-4"
                />
              )}
              <ul className="flex flex-col gap-3 max-w-2xl">
                {entry.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-4 text-fg-2 leading-relaxed text-[0.95rem] md:text-base">
                    <span className="font-mono text-[0.7rem] text-fg-3 pt-1 shrink-0">{String(bi + 1).padStart(2, "0")}</span>
                    <span><HighlightNumbers text={bullet} /></span>
                  </li>
                ))}
              </ul>

              {entry.link && (
                <a href={entry.link} target="_blank" rel="noopener noreferrer" className="link-u mt-5 text-sm font-medium text-fg">
                  View evidence <ArrowUpRight size={14} />
                </a>
              )}

              {entry.photos && entry.photos.length > 0 && isOpen && (
                <figure className="mt-8">
                  <Carousel photos={entry.photos} alts={entry.photoAlts} autoplay autoplayInterval={4000} />
                  <figcaption className="fig-caption mt-3">
                    <b>Fig.</b>{entry.role}, {entry.org}.
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [tab, setTab] = useState(EXPERIENCE[0].id);
  const [openId, setOpenId] = useState<string | null>(null);
  const block = EXPERIENCE.find((b) => b.id === tab) ?? EXPERIENCE[0];

  return (
    <section id="experience" className="section-y bg-surface">
      <div className="container-x">
        <SectionHeader
          index="02"
          runningHead="Career"
          title="Experience"
          description="Leading national tech-education programmes, building systems in the Egyptian Navy, and years of IEEE community work."
        />

        {/* Department index — plain text tabs */}
        <FadeIn className="mb-2 -mx-5 px-5 md:mx-0 md:px-0 overflow-x-auto no-scrollbar">
          <div role="tablist" className="flex items-baseline gap-x-5 md:gap-x-6 gap-y-2 whitespace-nowrap md:flex-wrap">
            {EXPERIENCE.map((b, i) => {
              const active = b.id === tab;
              return (
                <span key={b.id} className="flex items-baseline gap-x-5 md:gap-x-6">
                  {i > 0 && <span className="text-fg-3/40 font-serif text-xl">/</span>}
                  <button
                    role="tab"
                    aria-selected={active}
                    onClick={() => { setTab(b.id); setOpenId(null); }}
                    className={`font-serif text-xl transition-colors pb-1 border-b-2 ${
                      active ? "text-fg border-accent" : "text-fg-3 border-transparent hover:text-fg"
                    }`}
                  >
                    <span className="md:hidden">{SHORT[b.id] ?? b.heading}</span>
                    <span className="hidden md:inline">{b.heading}</span>
                    <sup className="ml-1 font-mono text-[0.6rem] text-fg-3">{b.entries.length}</sup>
                  </button>
                </span>
              );
            })}
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={block.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 border-t-2 border-fg"
          >
            {block.entries.map((entry, ei) => {
              const id = `${block.id}-${ei}`;
              return (
                <Entry
                  key={id}
                  entry={entry}
                  isOpen={openId === id}
                  onToggle={() => setOpenId(openId === id ? null : id)}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

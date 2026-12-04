"use client";

import { SKILLS } from "@/lib/data";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const PROFICIENCY_COLOR: Record<string, string> = {
  Advanced:     "bg-accent",
  Comfortable:  "bg-amber-400",
  Practicing:   "bg-sky-400",
  Methodology:  "bg-violet-400",
  Leadership:   "bg-emerald-400",
};

export default function Skills() {
  return (
    <section id="skills" className="section-y bg-surface">
      <div className="container-x">
        <SectionHeader index="04" runningHead="Toolkit" title="Expertise" />

        <FadeIn>
          {/* Table header (desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-8 border-b-2 border-fg pb-2 kicker !text-fg">
            <span className="col-span-1">No.</span>
            <span className="col-span-3">Discipline</span>
            <span className="col-span-2">Level</span>
            <span className="col-span-6">Tools &amp; practices</span>
          </div>
          <div className="md:hidden border-t-2 border-fg" />

          {SKILLS.map((cat) => (
            <div
              key={cat.heading}
              className="grid grid-cols-[auto_1fr] md:grid-cols-12 gap-x-4 md:gap-x-8 gap-y-2 py-6 border-b border-border items-baseline"
            >
              <span className="md:col-span-1 font-mono text-xs text-fg-3">{cat.number}</span>
              <h3 className="md:col-span-3 font-serif text-2xl font-bold text-fg leading-tight">{cat.heading}</h3>
              <span className="col-start-2 md:col-start-auto md:col-span-2 flex items-center gap-2 kicker">
                <span className={`w-2 h-2 ${PROFICIENCY_COLOR[cat.proficiency] ?? "bg-fg-3"}`} />
                {cat.proficiency}
              </span>
              <p className="col-start-2 md:col-start-auto md:col-span-6 text-fg-2 leading-relaxed">
                {cat.skills.map((skill, i) => (
                  <span key={skill}>
                    {skill}
                    {i < cat.skills.length - 1 && <span className="text-accent mx-2">/</span>}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}

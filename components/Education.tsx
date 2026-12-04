"use client";

import { EDUCATION } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="section-y">
      <div className="container-x">
        <SectionHeader index="05" runningHead="Studies" title="Education" />

        <div className="grid md:grid-cols-2 border-t-2 border-fg md:divide-x divide-border">
          {EDUCATION.map((item, i) => (
            <FadeIn key={item.id} delay={0.08 * i} className={`py-8 ${i === 0 ? "md:pr-10" : "md:pl-10 border-t md:border-t-0 border-border"}`}>
              <article className="flex flex-col h-full">
                <div className="flex items-center justify-between gap-4">
                  <span className="kicker">{item.type === "degree" ? "Degree" : "Certificate"}</span>
                  <span className="font-mono text-xs text-fg-3">{item.period}</span>
                </div>

                <div className="mt-6 flex items-start gap-4">
                  {item.logo && (
                    <span className="w-14 h-14 shrink-0 border border-border bg-white flex items-center justify-center p-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.logo} alt={`${item.institution} logo`} className="w-full h-full object-contain" />
                    </span>
                  )}
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-fg leading-tight">{item.degree}</h3>
                </div>

                <p className="mt-4 text-fg font-medium">{item.institution}</p>
                <p className="font-serif italic text-fg-3">{item.field}</p>
                {item.note && <p className="mt-1 text-sm text-fg-3">{item.note}</p>}

                <div className="mt-auto pt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-border">
                  {item.grade && <span className="kicker !text-accent">{item.grade}</span>}
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="link-u text-sm font-medium text-fg">
                      {item.linkLabel} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

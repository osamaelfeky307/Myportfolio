"use client";

import Image from "next/image";
import { PERSONAL, PROJECTS, Project } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";

const STATUS_COLOR: Record<Project["statusVariant"], string> = {
  award:     "text-accent",
  deployed:  "text-emerald-700",
  research:  "text-violet-700",
  completed: "text-fg-2",
  published: "text-fg-2",
};

function EvidenceLink({ project }: { project: Project }) {
  if (project.evidenceUrl === "#") {
    return <span className="kicker !text-fg-3/60">Link coming soon</span>;
  }
  return (
    <a href={project.evidenceUrl} target="_blank" rel="noopener noreferrer" className="link-u text-sm font-medium text-fg">
      {project.evidenceLabel} <ArrowUpRight size={14} />
    </a>
  );
}

function TechLine({ stack }: { stack: string[] }) {
  return (
    <p className="font-mono text-[0.72rem] text-fg-3 leading-relaxed">
      <span className="text-fg-2">Stack —</span> {stack.join(" · ")}
    </p>
  );
}

export default function Work() {
  const [featured, ...rest] = PROJECTS;

  return (
    <section id="work" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="01"
          runningHead="Projects"
          title="Selected Work"
          description="AI-powered healthcare, production systems and cross-platform apps, from award-winning prototypes to deployed tools."
        />

        {/* ── Feature spread ── */}
        <FadeIn>
          <article className="grid md:grid-cols-12 gap-6 md:gap-10 pb-12 md:pb-16 border-b border-fg">
            <figure className="md:col-span-7">
              <div className="group relative aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src="/photos/Benha%20University%20Innovation%20Marathon%202024/482014349_1179852523499543_4352729009518089294_n.jpg"
                  alt="Team receiving 1st place at the Benha University AI Innovations Marathon"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover object-[center_62%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="fig-caption mt-3">
                <b>Fig. 2</b>The team with the first-place cheque, Benha University AI Innovations Marathon, 2024.
              </figcaption>
            </figure>

            <div className="md:col-span-5 flex flex-col">
              <div className="flex items-baseline justify-between border-b border-border pb-3">
                <span className="kicker">{featured.categoryLabel}</span>
                <span className="font-serif text-4xl font-bold text-accent leading-none">01</span>
              </div>
              <h3 className="mt-5 font-serif text-4xl md:text-5xl font-bold text-fg leading-[1.02] tracking-tight">
                {featured.title}
              </h3>
              <p className={`mt-4 kicker ${STATUS_COLOR[featured.statusVariant]}`}>{featured.status}</p>
              <p className="dropcap mt-5 text-fg-2 text-base md:text-lg leading-relaxed">
                {featured.description}
              </p>
              <div className="mt-auto pt-6 flex flex-col gap-4">
                <TechLine stack={featured.techStack} />
                <EvidenceLink project={featured} />
              </div>
            </div>
          </article>
        </FadeIn>

        {/* ── Columns ── */}
        <div className="mt-10 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {rest.map((project, i) => (
            <FadeIn key={project.id} delay={0.06 * i} className="h-full">
              <article className="group h-full flex flex-col border-t-2 border-fg pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="kicker">{project.categoryLabel}</span>
                  <span className="font-serif text-2xl font-bold text-fg-3/50 group-hover:text-accent transition-colors leading-none">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-fg leading-tight">{project.title}</h3>
                <p className={`mt-2 kicker !text-[0.62rem] ${STATUS_COLOR[project.statusVariant]}`}>{project.status}</p>
                <p className="mt-4 text-[0.95rem] text-fg-2 leading-relaxed">{project.description}</p>
                <div className="mt-auto pt-6 flex flex-col gap-3">
                  <TechLine stack={project.techStack} />
                  <EvidenceLink project={project} />
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 pt-4 border-t border-border flex justify-end">
          <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="link-u font-serif italic text-lg text-fg">
            More work on GitHub <ArrowUpRight size={16} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import Carousel from "./Carousel";
import SectionHeader from "./SectionHeader";

const QUICK_FACTS = [
  { label: "Role",      value: "Remote SWE" },
  { label: "Location",  value: "Beheira, Egypt" },
  { label: "Focus",     value: "AI / Backend" },
  { label: "IEEE Lead", value: "2023–2024" },
  { label: "Military",  value: "Completed" },
  { label: "Open to",   value: "Travel worldwide" },
];

const AWARDS = [
  {
    title: "1st Place — AI Innovations Marathon",
    sub: "Benha University · 10k EGP",
    link: "https://drive.google.com/drive/folders/1Ce2XdTLHaSnNDQXwzuyeldnWMRXPkE_V",
    photos: [
      "/photos/Benha%20University%20Innovation%20Marathon%202024/481220897_1179852690166193_3549693147263768593_n.jpg",
      "/photos/Benha%20University%20Innovation%20Marathon%202024/481235951_1179852833499512_5482751438619464716_n.jpg",
      "/photos/Benha%20University%20Innovation%20Marathon%202024/481249161_1179852516832877_3238998913602376019_n.jpg",
      "/photos/Benha%20University%20Innovation%20Marathon%202024/481294474_1179852643499531_666212632487433498_n.jpg",
      "/photos/Benha%20University%20Innovation%20Marathon%202024/481660285_1179852546832874_3027378097994658811_n.jpg",
      "/photos/Benha%20University%20Innovation%20Marathon%202024/482014349_1179852523499543_4352729009518089294_n.jpg",
      "/photos/Benha%20University%20Innovation%20Marathon%202024/screenshot.png",
    ],
  },
  {
    title: "IEEE Egypt Section Recognition",
    sub: "IEEEXtreme Section Lead",
    link: "https://drive.google.com/drive/folders/1RxBoHf_a4jXhp6Khy1q1VUedI7SubA_U?usp=sharing",
    photos: [
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/1.jpg",
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/2.jpg",
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/3.jpg",
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/4.jpg",
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/5.jpg",
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/6.jpg",
      "/photos/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/Recognition%20as%20IEEEXtreme%20Egypt%20Section%20Lead/7.jpg",
    ],
  },
  {
    title: "IEEE ESPC 2024 — 4th Place",
    sub: "ASD Detection · 4th of 27",
    link: "https://docs.google.com/document/d/1FkEIvOTknGhugJp0YrEbtjzlpYiMAwXg/view",
    photos: [
      "/photos/ESPC/1.webp",
      "/photos/ESPC/3.webp",
      "/photos/ESPC/653682085_18072646319539726_5550343415220154945_n.jpg",
      "/photos/ESPC/656265813_18124663498582559_8893943703404040947_n.webp",
      "/photos/ESPC/661432800_18546957016064013_8229366589335145903_n.webp",
      "/photos/ESPC/669841380_18400168786151335_1623267603938936550_n.webp",
      "/photos/ESPC/670351179_18160857697436735_8513955594080316055_n.jpg",
      "/photos/ESPC/670649105_18402462910150873_6401348613299999215_n.webp",
      "/photos/ESPC/Gemini_Generated_Image_55mizi55mizi55mi.jfif",
    ],
  },
];

export default function About() {
  return (
    <section id="about" className="section-y">
      <div className="container-x">
        <SectionHeader index="03" runningHead="Profile" title="About" />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Essay */}
          <FadeIn className="lg:col-span-8">
            <p className="font-serif text-3xl md:text-4xl leading-[1.15] text-fg">
              Building software that matters, from AI diagnostics to infrastructure.
            </p>
            <div className="mt-8 md:columns-2 md:gap-10 text-base text-fg-2 leading-[1.8] [&>p]:mb-5 [&>p]:break-inside-avoid-column">
              <p className="dropcap">
                I am a Medical Informatics graduate specializing in Computers and Artificial Intelligence from Benha University. I am ambitious and detail-oriented, with practical experience in software development following the SDLC process, from requirements gathering and design to implementation and testing.
              </p>
              <p>
                I have hands-on experience in Python, data analysis, and AI techniques, as well as mobile app development using Flutter and Dart, and web development using React and Vite.
              </p>
              <p>
                I am focused on applying AI solutions and structured software development in Medical Informatics to improve healthcare outcomes and streamline medical workflows.
              </p>
              <p>
                I recently trained in the HorizonCraft program, an international placement program connecting engineers with companies abroad. I am open to travel anywhere and genuinely enjoy working with people from different cultures and backgrounds.
              </p>
            </div>
          </FadeIn>

          {/* Fact sheet */}
          <FadeIn delay={0.1} className="lg:col-span-4">
            <aside className="lg:border-l lg:border-border lg:pl-8">
              <div className="kicker !text-fg border-b-2 border-fg pb-2">Snapshot</div>
              <dl>
                {QUICK_FACTS.map(({ label, value }) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-3 border-b border-border">
                    <dt className="kicker">{label}</dt>
                    <dd className="font-serif text-lg text-fg text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </FadeIn>
        </div>

        {/* Honours */}
        <FadeIn className="mt-16 md:mt-24 border-t-2 border-fg pt-2.5 flex items-baseline justify-between kicker !text-fg">
          <span>Honours</span>
          <span className="text-fg-3">{AWARDS.length} entries</span>
        </FadeIn>

        <div className="mt-8 grid md:grid-cols-3 gap-10 md:gap-8">
          {AWARDS.map((award, i) => {
            const hasLink = award.link !== "#";
            return (
              <FadeIn key={award.title} delay={0.08 * i}>
                <figure>
                  <Carousel photos={award.photos} autoplay autoplayInterval={3500 + i * 600} />
                  <figcaption className="mt-4">
                    <span className="font-mono text-[0.7rem] text-accent">Fig. {i + 3}</span>
                    <div className="mt-1 font-serif text-xl font-bold text-fg leading-snug">{award.title}</div>
                    <div className="mt-1 font-serif italic text-fg-3">{award.sub}</div>
                    {hasLink && (
                      <a href={award.link} target="_blank" rel="noopener noreferrer" className="link-u mt-3 text-sm font-medium text-fg">
                        View evidence <ArrowUpRight size={14} />
                      </a>
                    )}
                  </figcaption>
                </figure>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

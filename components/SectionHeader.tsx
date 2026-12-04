import FadeIn from "./FadeIn";

/**
 * Journal-style section opener: ink rule + running head,
 * large serif title, optional italic standfirst beside it.
 */
export default function SectionHeader({
  index,
  runningHead,
  title,
  description,
}: {
  index: string;
  runningHead: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <FadeIn className="mb-10 md:mb-16">
      <div className="border-t-2 border-fg pt-2.5 flex items-baseline justify-between kicker !text-fg">
        <span>No. {index}</span>
        <span className="text-fg-3">{runningHead}</span>
      </div>
      <div className="mt-6 md:mt-8 grid md:grid-cols-12 gap-5 md:gap-8 items-end">
        <h2 className="md:col-span-7 font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-fg leading-[0.95]">
          {title}
        </h2>
        {description && (
          <p className="md:col-span-5 font-serif italic text-lg md:text-xl text-fg-2 leading-snug md:border-l md:border-border md:pl-6">
            {description}
          </p>
        )}
      </div>
    </FadeIn>
  );
}

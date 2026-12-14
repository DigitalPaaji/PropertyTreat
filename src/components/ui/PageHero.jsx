import MaskedHeading from "@/components/effects/MaskedHeading";

// Shared compact hero for About, Contact, Services and legal pages.
export default function PageHero({ label, lines, text, children }) {
  return (
    <section className="relative px-5 pb-14 pt-36 md:px-10 md:pb-20 md:pt-44">
      <div className="mx-auto max-w-[1600px]">
        <p className="mb-6 flex items-center gap-3 text-sm font-semibold text-brand">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-brand" />
          {label}
        </p>
        <MaskedHeading
          as="h1"
          immediate
          delay={0.1}
          lines={lines}
          className="max-w-5xl font-display text-[clamp(2.6rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight"
        />
        {text && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>}
        {children}
      </div>
    </section>
  );
}

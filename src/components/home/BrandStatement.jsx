import MarqueeText from "@/components/common/MarqueeText";
import MagneticButton from "@/components/common/MagneticButton";

export default function BrandStatement() {
  return (
    <section className="bg-brand py-20 text-white md:py-28" aria-label="Get a free quote">
      <MarqueeText text="PROTECT • SECURE • STYLE • AUTOMATE" variant="red" speed={45} separator="" />
      <div className="mt-10 flex flex-col items-center gap-6 px-5 text-center">
        <p className="text-[clamp(1.5rem,4vw,3rem)] font-extrabold tracking-tight">Let&apos;s Treat Your Property Right.</p>
        <MagneticButton href="/contact" variant="white">GET A FREE QUOTE</MagneticButton>
      </div>
    </section>
  );
}

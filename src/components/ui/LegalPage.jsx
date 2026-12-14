import PageHero from "@/components/ui/PageHero";

export default function LegalPage({ label, lines, sections }) {
  return (
    <>
      <PageHero label={label} lines={lines} />
      <section className="px-5 pb-24 md:px-10 md:pb-36">
        <div className="mx-auto max-w-3xl space-y-10">
          <p className="rounded-lg border border-brand/40 bg-white p-5 text-sm">
            Draft placeholder content. Have this reviewed and replaced with your final legal text before launch.
          </p>
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-2xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

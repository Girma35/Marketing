import { BookCall, Section, SectionHeader } from "./shared";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We identify repetitive processes that consume time or create operational bottlenecks.",
  },
  {
    n: "02",
    title: "Design",
    body: "I map the existing workflow and design an automation around the actual business requirements.",
  },
  {
    n: "03",
    title: "Build",
    body: "I integrate AI, APIs, databases, and business tools to create the automation.",
  },
  {
    n: "04",
    title: "Optimize",
    body: "After deployment, the system can be monitored and improved as the business evolves.",
  },
];

export function Process() {
  return (
    <Section id="process" className="bg-surface">
      <SectionHeader eyebrow="How It Works" title="From Manual Process to Working System" />

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <article key={s.n} className="bg-background p-6">
            <span className="font-mono text-sm text-signal">{s.n}</span>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <BookCall label="Let's Find Something to Automate" size="lg" />
        <p className="text-sm text-muted-foreground">Free 30-minute discovery call.</p>
      </div>
    </Section>
  );
}

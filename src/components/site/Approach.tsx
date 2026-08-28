import { Section, SectionHeader } from "./shared";

const points = [
  {
    title: "Business First",
    body: "I start with the business problem, not the technology.",
  },
  {
    title: "Practical Automation",
    body: "The goal is to eliminate repetitive manual work, not add unnecessary complexity.",
  },
  {
    title: "Custom Systems",
    body: "Every business has different workflows, so automations are designed around the company's actual process.",
  },
  {
    title: "AI + Automation",
    body: "I combine AI capabilities with traditional automation, APIs, databases, and software integrations.",
  },
  {
    title: "Measurable Value",
    body: "The objective is to save time, reduce repetitive work, improve response speed, or increase operational capacity.",
  },
];

const fits = [
  "Have employees doing repetitive digital tasks",
  "Process large amounts of information",
  "Receive many repetitive requests",
  "Manually transfer data between systems",
  "Regularly research information online",
  "Process many documents",
  "Have repetitive sales or support workflows",
  "Already use several software tools that don't communicate well",
];

export function Approach() {
  return (
    <>
      <Section id="approach" className="bg-surface">
        <SectionHeader eyebrow="Approach" title="Why Work With Me" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <article key={p.title} className="bg-background p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </article>
          ))}
          <div className="hidden bg-background p-6 lg:block" aria-hidden />
        </div>
      </Section>

      <Section id="fit">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Fit"
            title="Is Automation Right for Your Business?"
            description="Good candidates usually share a few traits. If several of these describe your company, there is probably something worth automating."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {fits.map((f) => (
              <li
                key={f}
                className="rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 border-l-2 border-signal pl-5 text-base text-muted-foreground">
          If your process is repetitive, digital, and predictable, there may be an opportunity to
          automate it.
        </p>
      </Section>
    </>
  );
}

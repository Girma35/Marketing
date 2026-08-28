import { SectionHeader } from "./shared";

const steps = ["Search", "Collect", "Filter", "Understand", "Qualify", "Score", "Alert"];

export function CaseStudy() {
  return (
    <section id="example" className="section-y bg-ink text-background">
      <div className="container-x">
        <SectionHeader
          invert
          eyebrow="Example Build"
          title="AI Tender / RFP Agent"
          description="A construction company shouldn't need someone to manually search dozens of tender sources every morning."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl border border-background/15 bg-background/[0.04] p-6 sm:p-8">
            <p className="eyebrow text-background/50">Workflow</p>
            <ol className="mt-5 flex flex-wrap items-center gap-2">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="rounded-md border border-background/15 bg-background/[0.06] px-3 py-1.5 font-mono text-xs tracking-wide text-background/90">
                    {s}
                  </span>
                  {i < steps.length - 1 ? (
                    <span aria-hidden className="text-background/30">
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>

            <p className="mt-8 text-sm leading-relaxed text-background/70">
              The system continuously searches relevant sources, analyzes opportunities against the
              company's requirements, and alerts the team when a relevant opportunity is found.
              Everything below is an illustration of the type of system I can build — not a client
              result.
            </p>
          </div>

          <div className="rounded-xl border border-signal/40 bg-background p-6 text-foreground shadow-lg">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-signal" />
              <p className="font-mono text-xs tracking-widest text-signal uppercase">
                New Opportunity Found
              </p>
            </div>
            <h3 className="mt-4 text-xl font-semibold">Road Construction Project</h3>
            <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
              {[
                ["Location", "Oromia"],
                ["Estimated Value", "$420,000"],
                ["Deadline", "September 18"],
                ["Qualification Match", "87%"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-2.5">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-mono font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-[87%] rounded-full bg-signal" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Illustrative alert payload delivered to email, Slack, or the team's dashboard.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

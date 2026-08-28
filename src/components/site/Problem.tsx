import { Section, SectionHeader } from "./shared";

const problems = [
  "Manually searching for opportunities",
  "Copying information between systems",
  "Processing repetitive documents",
  "Responding to repetitive customer questions",
  "Manually qualifying leads",
  "Creating repetitive reports",
  "Extracting information from documents",
  "Monitoring websites or data sources",
  "Sending repetitive emails and notifications",
  "Manually moving data between applications",
];

export function Problem() {
  return (
    <Section id="problem" className="bg-surface">
      <SectionHeader
        eyebrow="The Problem"
        title="Your Team Shouldn't Spend Hours Doing Work Software Can Handle"
        description="Most companies have a handful of tasks that repeat every single day. They are predictable, digital, and rule-based — exactly the kind of work a well-designed system should be doing instead of a person."
      />

      <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-2">
        {problems.map((p, i) => (
          <li key={p} className="flex items-baseline gap-4 bg-background px-5 py-4">
            <span className="font-mono text-xs text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[0.98rem]">{p}</span>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-3xl border-l-2 border-signal pl-5 text-base leading-relaxed text-muted-foreground">
        My starting point is always the same: I look for processes where employees repeatedly
        perform predictable work, then determine whether automation can realistically remove that
        workload — and whether it is worth doing at all.
      </p>
    </Section>
  );
}

import { FileSearch, FileText, MessagesSquare, Radar, Share2, Bot } from "lucide-react";
import { Section, SectionHeader } from "./shared";

const solutions = [
  {
    icon: FileSearch,
    title: "AI Lead Qualification",
    body: "Automatically capture, analyze, qualify, and route incoming leads so your team only touches the ones worth a conversation.",
  },
  {
    icon: FileText,
    title: "Document Processing",
    body: "Extract important information from invoices, applications, contracts, forms, and other documents, then push it where it belongs.",
  },
  {
    icon: MessagesSquare,
    title: "AI Customer Support",
    body: "Automate repetitive customer questions and route complex or sensitive requests to a human with full context.",
  },
  {
    icon: Radar,
    title: "Research & Monitoring",
    body: "Continuously monitor websites, data sources, and opportunities, and notify the business the moment something important appears.",
  },
  {
    icon: Share2,
    title: "Business Workflows",
    body: "Connect the tools a company already uses and automate the repetitive handoffs between them.",
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    body: "Build specialized agents that perform research, classification, analysis, or other defined business tasks.",
  },
];

export function Solutions() {
  return (
    <Section id="solutions">
      <SectionHeader
        eyebrow="Capabilities"
        title="What I Automate"
        description="These are the categories of work I build systems around. Not every automation fits every company — each solution is designed around your actual workflow, tools, and constraints."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s) => (
          <article
            key={s.title}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/25"
          >
            <span className="flex size-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <s.icon className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

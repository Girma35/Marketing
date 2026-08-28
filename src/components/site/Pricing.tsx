import { Check } from "lucide-react";
import { BookCall, Section, SectionHeader } from "./shared";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Automation Starter",
    position: "Start Small",
    price: "$100",
    description: "For businesses that want to automate one small repetitive task.",
    who: "One clear, contained process that eats time every week.",
    includes: [
      "One automation workflow",
      "One business process",
      "Basic AI integration where appropriate",
      "Connection between existing tools",
      "Basic testing",
      "Deployment and setup",
      "Short handover and documentation",
    ],
    examples: [
      "Automatically classify incoming messages",
      "Extract information from documents",
      "Send automated notifications",
      "Automatically organize incoming data",
      "Simple lead qualification",
      "Simple AI-powered email workflow",
    ],
    featured: false,
  },
  {
    name: "Business Automation",
    position: "Most Popular",
    price: "$500",
    description:
      "For businesses with a more valuable repetitive workflow that requires multiple steps and integrations.",
    who: "A multi-step process that crosses two or more tools.",
    includes: [
      "Workflow analysis",
      "Custom automation design",
      "Multiple automation steps",
      "AI integration",
      "API and tool integrations",
      "Data processing",
      "Automated notifications and actions",
      "Testing and deployment",
      "Basic documentation",
      "Post-launch support",
    ],
    examples: [
      "Lead capture → AI qualification → CRM → notification",
      "Document → AI extraction → database → notification",
      "Customer inquiry → AI analysis → response/routing",
      "Website monitoring → AI analysis → opportunity alert",
    ],
    featured: true,
  },
  {
    name: "AI Automation System",
    position: "Complete Automation",
    price: "$1,000",
    description: "For businesses that want a complete custom AI-powered workflow.",
    who: "A core operational workflow with real business value attached to it.",
    includes: [
      "Detailed workflow discovery",
      "Process analysis",
      "Custom automation architecture",
      "Multiple integrations",
      "AI agent or AI workflow",
      "Database or structured data handling where needed",
      "API integrations",
      "Business logic",
      "Automated notifications and actions",
      "Testing and deployment",
      "Documentation",
      "Post-launch support",
      "Initial optimization",
    ],
    examples: [
      "AI Tender / RFP agent",
      "AI research and monitoring system",
      "Advanced lead qualification system",
      "Document processing pipeline",
      "AI customer support workflow",
      "Multi-step internal business automation",
    ],
    featured: false,
  },
];

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHeader
        eyebrow="Offers"
        title="Service Packages"
        description="These are starting packages, not a rigid price list. They exist so you know the approximate investment level before we ever get on a call."
      />

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <article
            key={t.name}
            className={cn(
              "flex h-full flex-col rounded-xl border border-border bg-card p-6 sm:p-7",
              t.featured && "border-signal shadow-lg lg:-mt-4 lg:pt-9 lg:pb-9",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow">{t.position}</span>
              {t.featured ? (
                <span className="rounded-full bg-signal px-2.5 py-1 font-mono text-[0.65rem] tracking-widest text-signal-foreground uppercase">
                  Most Popular
                </span>
              ) : null}
            </div>

            <h3 className="mt-4 text-xl font-semibold">{t.name}</h3>
            <p className="mt-3 font-display text-3xl font-semibold">
              <span className="text-sm font-normal text-muted-foreground">Starting at </span>
              {t.price}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.description}</p>

            <p className="mt-5 rounded-md bg-surface px-4 py-3 text-sm">
              <span className="font-medium">Who it's for: </span>
              <span className="text-muted-foreground">{t.who}</span>
            </p>

            <p className="eyebrow mt-6">What's included</p>
            <ul className="mt-3 space-y-2">
              {t.includes.map((i) => (
                <li key={i} className="flex gap-2.5 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>

            <p className="eyebrow mt-6">Example use cases</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {t.examples.map((e) => (
                <li key={e}>— {e}</li>
              ))}
            </ul>

            <div className="mt-8 pt-2">
              <BookCall
                className="w-full"
                variant={t.featured ? "signal" : "inkOutline"}
              />
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Every business workflow is different. Final scope is confirmed after the discovery call.
      </p>

      <div className="mt-12 rounded-xl border border-border bg-surface p-8 text-center sm:p-10">
        <h3 className="text-2xl font-semibold">Not Sure Which One You Need?</h3>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          That's exactly what the discovery call is for. Show me the process your team currently
          handles manually, and I'll help you determine what can realistically be automated.
        </p>
        <div className="mt-6 flex justify-center">
          <BookCall size="xl" />
        </div>
      </div>
    </Section>
  );
}

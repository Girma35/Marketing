import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookCall, CAL_LINK, Section, SectionHeader } from "./shared";

export const faqs = [
  {
    q: "Do you only build AI agents?",
    a: "No. I use whatever combination of AI, APIs, automation platforms, databases, and software is appropriate for the problem.",
  },
  {
    q: "Can you automate a workflow I already have?",
    a: "Yes. Existing workflows can be analyzed and redesigned to reduce repetitive manual work.",
  },
  {
    q: "Do I need to replace my existing software?",
    a: "Usually not. The goal is often to connect and automate the tools you already use.",
  },
  {
    q: "How does the first call work?",
    a: "We discuss your current workflow, identify repetitive or expensive tasks, and determine whether automation makes sense.",
  },
  {
    q: "How much does automation cost?",
    a: "Pricing depends on the complexity and business value of the workflow. After understanding the process, I can recommend an appropriate solution.",
  },
];

export function MidCTA() {
  return (
    <Section className="bg-surface">
      <div className="rounded-xl border border-border bg-background p-8 sm:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
              Have a Process Your Team Does Manually?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Let's look at it together and see whether automation can save your team time.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <BookCall size="xl" />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              No obligation. Just bring me the process that's wasting your team's time.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function FAQ() {
  return (
    <Section id="faq">
      <SectionHeader eyebrow="FAQ" title="Common Questions" />
      <div className="mt-10 max-w-3xl">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

export function FinalCTA() {
  return (
    <section className="section-y relative overflow-hidden bg-ink text-background">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.08]" />
      <div className="container-x relative text-center">
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-semibold text-balance sm:text-5xl">
          Stop Paying People to Do Work Software Can Do.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-background/70 sm:text-lg">
          Let's find one repetitive process worth automating.
        </p>
        <div className="mt-8 flex justify-center">
          <BookCall size="xl" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-x flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Girma — AI Automation Studio
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-sm">
          <a href="#solutions" className="text-muted-foreground hover:text-foreground">
            Solutions
          </a>
          <a href="#pricing" className="text-muted-foreground hover:text-foreground">
            Pricing
          </a>
          <a href="#faq" className="text-muted-foreground hover:text-foreground">
            FAQ
          </a>
          <a
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:text-signal"
          >
            Book a Call
          </a>
        </nav>
      </div>
    </footer>
  );
}

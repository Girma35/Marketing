import { ArrowRight, Database, Cpu, Workflow, Zap } from "lucide-react";
import { BookCall } from "./shared";
import { Button } from "@/components/ui/button";

const flow = [
  { icon: Database, label: "Business Data", note: "Emails, docs, CRM, sites" },
  { icon: Cpu, label: "AI Processing", note: "Read, classify, decide" },
  { icon: Workflow, label: "Automation", note: "APIs and integrations" },
  { icon: Zap, label: "Business Action", note: "Alert, update, respond" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]" />
      <div className="container-x relative pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-rise">
            <p className="eyebrow">AI Automation Studio</p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl lg:text-[3.4rem]">
              Turn Repetitive Business Work Into Automated Systems
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I build practical AI automations that help businesses eliminate repetitive manual
              work, save time, and operate more efficiently.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookCall size="xl" />
              <Button asChild size="xl" variant="inkOutline">
                <a href="#process">
                  See How It Works <ArrowRight />
                </a>
              </Button>
            </div>
            <p className="mt-5 font-mono text-xs text-muted-foreground">
              30 minutes · No obligation · Bring one manual process
            </p>
          </div>

          <div className="animate-rise rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
            <p className="eyebrow">Automation Pipeline</p>
            <ol className="mt-5 space-y-3">
              {flow.map((step, i) => (
                <li key={step.label} className="relative">
                  <div className="flex items-center gap-4 rounded-lg border border-border bg-surface px-4 py-3.5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-ink text-primary-foreground">
                      <step.icon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{step.label}</span>
                      <span className="block text-xs text-muted-foreground">{step.note}</span>
                    </span>
                    <span className="ml-auto font-mono text-xs text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  {i < flow.length - 1 ? (
                    <span
                      aria-hidden
                      className="mx-auto block h-3 w-px bg-border"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

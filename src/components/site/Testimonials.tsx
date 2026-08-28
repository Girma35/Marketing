import { Quote } from "lucide-react";
import { Section, SectionHeader } from "./shared";

/** Add real testimonials here once collected — the section stays hidden until then. */
export type Testimonial = { quote: string; name: string; company: string };

export const testimonials: Testimonial[] = [];

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials">
      <SectionHeader eyebrow="Social Proof" title="What Clients Say" />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure
            key={i}
            className="flex flex-col rounded-xl border border-border bg-card p-6"
          >
            <Quote className="size-5 text-signal" />
            <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4 text-sm">
              <span className="font-medium">{t.name}</span>
              <span className="text-muted-foreground"> — {t.company}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

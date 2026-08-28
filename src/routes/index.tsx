import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Problem } from "@/components/site/Problem";
import { Solutions } from "@/components/site/Solutions";
import { CaseStudy } from "@/components/site/CaseStudy";
import { Process } from "@/components/site/Process";
import { Pricing } from "@/components/site/Pricing";
import { YouTube } from "@/components/site/YouTube";
import { Testimonials } from "@/components/site/Testimonials";
import { Approach } from "@/components/site/Approach";
import { MidCTA, FAQ, FinalCTA, Footer, faqs } from "@/components/site/Closing";

const title = "AI Automation for Business Workflows | Girma";
const description =
  "I build practical AI automations that remove repetitive manual work — lead qualification, document processing, monitoring agents, and custom workflows. Book a free call.";
const siteUrl = "https://ai-automationss.lovable.app";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Automation Services",
  serviceType: "AI workflow automation",
  provider: { "@type": "Person", name: "Girma", url: siteUrl },
  url: siteUrl,
  description,
  offers: [
    { name: "Automation Starter", price: "100" },
    { name: "Business Automation", price: "500" },
    { name: "AI Automation System", price: "1000" },
  ].map((o) => ({
    "@type": "Offer",
    name: o.name,
    price: o.price,
    priceCurrency: "USD",
    url: `${siteUrl}#pricing`,
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(serviceSchema) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solutions />
        <CaseStudy />
        <Process />
        <Pricing />
        <YouTube />
        <Testimonials />
        <Approach />
        <MidCTA />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

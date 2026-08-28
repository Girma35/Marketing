import { Play } from "lucide-react";
import { Section, SectionHeader } from "./shared";
import { Button } from "@/components/ui/button";

/**
 * Add your videos here. Each entry renders a card automatically.
 * `youtubeId` is the part after `watch?v=` in the video URL.
 */
export type VideoItem = {
  youtubeId: string;
  title: string;
  description: string;
};

export const videos: VideoItem[] = [
  // { youtubeId: "xxxxxxxxxxx", title: "Video title", description: "Short description." },
];

const placeholders = [
  { title: "Building an AI Lead Qualifier", description: "Watch me build a real automation from scratch." },
  { title: "Document Processing Pipeline", description: "How I automated document extraction for a client." },
  { title: "Monitoring Agent Setup", description: "Building a system that watches for opportunities 24/7." },
];

export function YouTube() {
  const hasVideos = videos.length > 0;

  return (
    <Section id="youtube" className="bg-surface">
      <SectionHeader
        eyebrow="YouTube"
        title="Watch Me Build Real AI Automations"
        description="I don't just talk about AI. I build systems that solve real business problems."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hasVideos
          ? videos.map((v) => (
              <article
                key={v.youtubeId}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-video w-full overflow-hidden bg-ink">
                  <img
                    src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                    alt={`Thumbnail for ${v.title}`}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.description}
                  </p>
                  <div className="mt-5 pt-1">
                    <Button asChild variant="inkOutline" size="default">
                      <a
                        href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Play /> Watch on YouTube
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))
          : placeholders.map((p, i) => (
              <article
                key={i}
                className="flex flex-col overflow-hidden rounded-xl border border-dashed border-border bg-card"
              >
                <div className="flex aspect-video w-full items-center justify-center bg-ink/[0.04]">
                  <span className="flex size-12 items-center justify-center rounded-full border border-border bg-background">
                    <Play className="size-5 text-muted-foreground" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold text-muted-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-5 pt-1">
                    <Button variant="inkOutline" disabled>
                      <Play /> Watch on YouTube
                    </Button>
                  </div>
                </div>
              </article>
            ))}
      </div>
    </Section>
  );
}

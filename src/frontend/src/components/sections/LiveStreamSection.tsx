import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useStreamInfo } from "@/hooks/useQueries";
import { AlertCircle, Radio, Tv, Youtube } from "lucide-react";
import { motion } from "motion/react";

function StreamSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="aspect-video w-full rounded-lg bg-gaming-dark-3" />
      <Skeleton className="h-6 w-48 bg-gaming-dark-3" />
      <Skeleton className="h-4 w-96 bg-gaming-dark-3" />
    </div>
  );
}

export function LiveStreamSection() {
  const { data: streamInfo, isLoading } = useStreamInfo();

  return (
    <section id="live" className="py-20 relative bg-gaming-dark-2/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-sm bg-destructive/10 border-l-2 border-destructive">
            <Radio className="w-3.5 h-3.5 text-destructive animate-pulse flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-destructive">
              YouTube Live
            </span>
          </div>
          <h2 className="section-title text-foreground mb-2">
            Live{" "}
            <span
              className="text-destructive"
              style={{
                textShadow:
                  "0 0 20px oklch(0.58 0.22 22 / 0.5), 0 0 40px oklch(0.58 0.22 22 / 0.2)",
              }}
            >
              Stream
            </span>
          </h2>
          <div
            className="section-accent-line"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.58 0.22 22), transparent)",
            }}
          />
          <p className="text-foreground/50 max-w-md mx-auto mt-4 text-sm">
            Watch our live tournament streams. Don't miss a single headshot
            moment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {isLoading ? (
            <StreamSkeleton />
          ) : streamInfo?.isActive && streamInfo?.youtubeId ? (
            <div className="space-y-4">
              {/* Live badge */}
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-destructive text-destructive-foreground gap-1 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  LIVE NOW
                </Badge>
                <span className="font-display font-black uppercase text-lg text-foreground">
                  {streamInfo.channelName}
                </span>
              </div>

              {/* YouTube embed */}
              <div
                className="relative rounded-lg overflow-hidden border border-destructive/30 shadow-glow-red"
                style={{ paddingTop: "56.25%" }}
              >
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${streamInfo.youtubeId}?autoplay=0&rel=0&modestbranding=1`}
                  title={`${streamInfo.channelName} Live Stream`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {streamInfo.description && (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {streamInfo.description}
                </p>
              )}

              {/* YouTube link */}
              <a
                href={`https://www.youtube.com/watch?v=${streamInfo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-destructive hover:text-destructive/80 transition-colors"
              >
                <Youtube className="w-4 h-4" />
                Watch on YouTube
              </a>
            </div>
          ) : (
            /* Offline state */
            <div className="relative rounded-lg overflow-hidden border border-border bg-gaming-dark-2">
              <div
                className="flex flex-col items-center justify-center py-20 text-center"
                style={{
                  background:
                    "radial-gradient(ellipse at center, oklch(0.58 0.22 22 / 0.06) 0%, transparent 70%)",
                }}
              >
                <div className="w-20 h-20 rounded-full bg-gaming-dark-3 border border-border flex items-center justify-center mb-5">
                  <Tv className="w-10 h-10 text-muted-foreground opacity-40" />
                </div>
                <h3 className="font-display font-black uppercase text-xl text-muted-foreground mb-2">
                  No Live Stream
                </h3>
                <p className="text-muted-foreground/60 text-sm max-w-sm">
                  No tournament is currently being streamed. Check our schedule
                  and follow us for notifications when we go live!
                </p>
                {streamInfo?.channelName && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Youtube className="w-4 h-4 text-destructive" />
                    {streamInfo.channelName}
                  </div>
                )}
                {/* Visual decoration */}
                <div className="absolute inset-0 pointer-events-none bg-grid-pattern opacity-20" />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

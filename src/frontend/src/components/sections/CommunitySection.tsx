import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCommunityInfo } from "@/hooks/useQueries";
import { BookOpen, FileText, Globe, Trophy } from "lucide-react";
import { motion } from "motion/react";

function CommunitySkeleton() {
  return (
    <div className="space-y-4">
      {["cs1", "cs2", "cs3"].map((id) => (
        <div key={id} className="rounded-lg border border-border p-4">
          <Skeleton className="h-6 w-48 mb-2 bg-gaming-dark-3" />
          <Skeleton className="h-4 w-full bg-gaming-dark-3" />
          <Skeleton className="h-4 w-3/4 mt-1 bg-gaming-dark-3" />
        </div>
      ))}
    </div>
  );
}

const DEFAULT_RULES = `1. All players must register before participating in any tournament.
2. Players must use their registered Free Fire UID during matches.
3. Cheating, hacking, or using unauthorized software will result in immediate disqualification.
4. Players must join the match lobby at least 5 minutes before the scheduled time.
5. Late joiners (after match starts) will be disqualified for that round.
6. All disputes must be reported to admin within 15 minutes of the match ending.
7. Admin decisions are final and binding.
8. Be respectful to all players and maintain sportsmanship.
9. Players must have an active 7-day membership to participate.
10. Prize pool will be distributed within 24 hours of tournament completion.`;

const DEFAULT_PRIZE = `Solo Mode: RM 50 for 1st place, RM 30 for 2nd, RM 20 for 3rd
Duo Mode: RM 100 for 1st team, RM 60 for 2nd, RM 40 for 3rd
Squad Mode: RM 200 for 1st squad, RM 120 for 2nd, RM 80 for 3rd

Special Bonus: Headshot Champion (most headshots) receives an additional RM 20 bonus!
All prizes transferred via online banking within 24 hours.`;

const DEFAULT_DESC = `Build Your Future With Game (BYFWG) is the premier Free Fire tournament community in Malaysia. We run weekly competitive tournaments focused on headshot accuracy and tactical gameplay.

Our mission is to build a competitive, fair, and rewarding gaming community where players of all skill levels can compete, improve, and earn recognition for their skills.

Join hundreds of active players who battle weekly for glory, prizes, and ranking points. Your journey to becoming a Free Fire champion starts here!`;

export function CommunitySection() {
  const { data: communityInfo, isLoading } = useCommunityInfo();

  const rules = communityInfo?.rulesText || DEFAULT_RULES;
  const prizes = communityInfo?.prizePoolDescription || DEFAULT_PRIZE;
  const description = communityInfo?.tournamentDescription || DEFAULT_DESC;

  return (
    <section id="community" className="py-20 relative">
      <div className="absolute inset-0 bg-mesh pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-sm bg-gaming-purple/10 border-l-2 border-gaming-purple">
            <Globe className="w-3.5 h-3.5 text-gaming-purple flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gaming-purple">
              Community Hub
            </span>
          </div>
          <h2 className="section-title text-foreground mb-2">
            Tournament{" "}
            <span
              className="text-gaming-purple"
              style={{
                textShadow:
                  "0 0 20px oklch(0.58 0.22 300 / 0.5), 0 0 40px oklch(0.58 0.22 300 / 0.2)",
              }}
            >
              Community
            </span>
          </h2>
          <div
            className="section-accent-line"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.58 0.22 300), transparent)",
            }}
          />
          <p className="text-foreground/50 max-w-md mx-auto mt-4 text-sm">
            Everything you need to know about participating in BYFWG
            tournaments.
          </p>
        </motion.div>

        {isLoading ? (
          <CommunitySkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Accordion
              type="multiple"
              defaultValue={["description"]}
              className="space-y-3"
            >
              {/* About */}
              <AccordionItem
                value="description"
                className="card-elevated border border-gaming-purple/20 rounded-lg overflow-hidden data-[state=open]:border-gaming-purple/40 transition-colors"
              >
                <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-gaming-purple/5 transition-colors">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded bg-gaming-purple/10 border border-gaming-purple/20 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-4 h-4 text-gaming-purple" />
                    </div>
                    <span className="font-display font-black uppercase text-base text-foreground">
                      About BYFWG
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5">
                  <div className="pt-3 pl-11">
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {description}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Rules */}
              <AccordionItem
                value="rules"
                className="card-elevated border border-destructive/20 rounded-lg overflow-hidden data-[state=open]:border-destructive/40 transition-colors"
              >
                <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-destructive/5 transition-colors">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded bg-destructive/10 border border-destructive/20 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-4 h-4 text-destructive" />
                    </div>
                    <span className="font-display font-black uppercase text-base text-foreground">
                      Tournament Rules
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5">
                  <div className="pt-3 pl-11">
                    <div className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {rules}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Prizes */}
              <AccordionItem
                value="prizes"
                className="card-elevated border border-gaming-amber/20 rounded-lg overflow-hidden data-[state=open]:border-gaming-amber/40 transition-colors"
              >
                <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-gaming-amber/5 transition-colors">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded bg-gaming-amber/10 border border-gaming-amber/20 flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-4 h-4 text-gaming-amber" />
                    </div>
                    <span className="font-display font-black uppercase text-base text-foreground">
                      Prize Pool
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5">
                  <div className="pt-3 pl-11">
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {prizes}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Bottom CTA card */}
            <Card className="mt-6 bg-gaming-dark-2 border border-primary/20 shadow-glow-orange">
              <CardContent className="p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-black uppercase text-base text-foreground mb-1">
                    Ready to Compete?
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Register now and start your journey as a Free Fire champion.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("tournaments")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded font-bold uppercase text-sm tracking-wider hover:bg-primary/90 transition-colors shadow-glow-orange flex-shrink-0"
                >
                  Register Now
                </button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}

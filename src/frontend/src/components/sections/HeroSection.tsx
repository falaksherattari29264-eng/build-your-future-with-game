import { Button } from "@/components/ui/button";
import { ChevronDown, Flame, Swords, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const PARTICLES = [
  {
    id: "p1",
    left: "8%",
    top: "18%",
    duration: 3.0,
    delay: 0.0,
    size: "w-1 h-1",
  },
  {
    id: "p2",
    left: "20%",
    top: "62%",
    duration: 3.5,
    delay: 0.3,
    size: "w-1.5 h-1.5",
  },
  {
    id: "p3",
    left: "35%",
    top: "25%",
    duration: 4.0,
    delay: 0.6,
    size: "w-1 h-1",
  },
  {
    id: "p4",
    left: "52%",
    top: "70%",
    duration: 4.5,
    delay: 0.9,
    size: "w-0.5 h-0.5",
  },
  {
    id: "p5",
    left: "65%",
    top: "15%",
    duration: 5.0,
    delay: 1.2,
    size: "w-1 h-1",
  },
  {
    id: "p6",
    left: "75%",
    top: "55%",
    duration: 5.5,
    delay: 1.5,
    size: "w-1.5 h-1.5",
  },
  {
    id: "p7",
    left: "87%",
    top: "30%",
    duration: 6.0,
    delay: 1.8,
    size: "w-1 h-1",
  },
  {
    id: "p8",
    left: "93%",
    top: "75%",
    duration: 6.5,
    delay: 2.1,
    size: "w-0.5 h-0.5",
  },
];

const STATS = [
  { icon: Trophy, value: "Weekly", label: "Tournaments" },
  { icon: Users, value: "Solo/Duo/Squad", label: "All Modes" },
  { icon: Flame, value: "7-Day", label: "Membership" },
  { icon: Swords, value: "Cash", label: "Prizes" },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background ────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-banner.dim_1200x400.jpg"
          alt="Free Fire Tournament"
          className="w-full h-full object-cover object-center scale-105"
          style={{ filter: "saturate(1.3) brightness(0.75)" }}
        />
        {/* Gradient: left-heavy so headline pops, right side shows image */}
        <div className="absolute inset-0 bg-gradient-to-r from-gaming-dark via-gaming-dark/70 to-gaming-dark/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-gaming-dark/60 via-transparent to-gaming-dark" />
        {/* Subtle scanline texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)",
            backgroundSize: "100% 3px",
          }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        {/* Orange vignette bottom-left corner light leak */}
        <div
          className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at bottom left, oklch(0.72 0.18 50 / 0.12) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Particles ─────────────────────────────────────── */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className={`absolute rounded-full bg-primary/70 ${p.size}`}
            style={{ left: p.left, top: p.top }}
            animate={{ y: [-15, 15, -15], opacity: [0.2, 0.9, 0.2] }}
            transition={{
              duration: p.duration,
              repeat: Number.POSITIVE_INFINITY,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ── Content ───────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-sm bg-primary/15 border-l-2 border-primary"
          >
            <Flame className="w-3.5 h-3.5 text-primary animate-pulse flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Free Fire Headshot Zone
            </span>
          </motion.div>

          {/* Main headline — three-line stagger */}
          <div className="mb-6 overflow-hidden">
            {[
              {
                text: "Build Your",
                delay: 0.05,
                className: "text-foreground/90",
              },
              {
                text: "Future",
                delay: 0.15,
                className: "text-primary hero-glow-word",
              },
              {
                text: "With Game",
                delay: 0.25,
                className: "text-foreground/90",
              },
            ].map(({ text, delay, className }) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 60, skewY: 3 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <h1
                  className={`font-display font-black uppercase leading-[0.9] block ${className}`}
                  style={{
                    fontSize: "clamp(3rem, 8vw, 6rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {text}
                </h1>
              </motion.div>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-foreground/60 text-base sm:text-lg mb-8 max-w-md leading-relaxed"
          >
            Join the most competitive Free Fire tournament community in
            Malaysia. Prove your headshot skills and earn real prizes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-3 mb-14"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                onClick={() => onNavigate("tournaments")}
                className="h-12 px-8 bg-primary text-primary-foreground font-bold uppercase tracking-[0.12em] text-sm shadow-glow-orange border border-primary/60 hover:bg-primary/90 hover:shadow-[0_0_24px_oklch(0.72_0.18_50/0.6),0_0_48px_oklch(0.72_0.18_50/0.3)] transition-all duration-200"
              >
                <Trophy className="w-4 h-4 mr-2 flex-shrink-0" />
                Register Now
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate("schedule")}
                className="h-12 px-8 border-primary/40 text-primary bg-primary/5 hover:bg-primary/15 hover:border-primary/70 font-bold uppercase tracking-[0.12em] text-sm transition-all duration-200"
              >
                View Schedule
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-x-6 gap-y-3 pt-6 border-t border-primary/15"
          >
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="leading-none">
                  <div className="text-sm font-bold text-foreground">
                    {value}
                  </div>
                  <div className="text-xs text-foreground/50 mt-0.5">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Scroll cue ────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 2.2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-foreground/30">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-foreground/30" />
      </motion.div>
    </section>
  );
}

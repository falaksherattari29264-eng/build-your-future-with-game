import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { LiveStreamSection } from "@/components/sections/LiveStreamSection";
import { MemberStatusSection } from "@/components/sections/MemberStatusSection";
import { PaymentSection } from "@/components/sections/PaymentSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { TournamentSection } from "@/components/sections/TournamentSection";
import { Toaster } from "@/components/ui/sonner";
import { useIsAdmin } from "@/hooks/useQueries";
import { useEffect, useRef, useState } from "react";

type Section =
  | "home"
  | "tournaments"
  | "schedule"
  | "live"
  | "community"
  | "status"
  | "admin";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const { data: isAdmin } = useIsAdmin();
  const mainRef = useRef<HTMLDivElement>(null);

  // Scroll section into view on navigate
  const navigateTo = (section: string) => {
    const id = section as Section;
    setActiveSection(id);

    if (id === "admin") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Map section to DOM id
    const sectionMap: Record<string, string> = {
      home: "home",
      tournaments: "tournaments",
      schedule: "schedule",
      live: "live",
      community: "community",
      status: "status",
    };

    const domId = sectionMap[id];
    if (domId) {
      setTimeout(() => {
        const el = document.getElementById(domId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  // Track active section on scroll
  useEffect(() => {
    if (activeSection === "admin") return;

    const sections = [
      "home",
      "tournaments",
      "schedule",
      "live",
      "community",
      "status",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as Section;
            if (sections.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [activeSection]);

  // Update page title
  useEffect(() => {
    document.title = "Build Your Future With Game | Free Fire Headshot Zone";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Join the most competitive Free Fire tournament community. Register for weekly headshot zone tournaments, check your membership status, and watch live streams.",
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      {/* Main Content */}
      <main ref={mainRef}>
        {activeSection === "admin" && isAdmin ? (
          <div className="pt-16">
            <AdminPanel />
          </div>
        ) : (
          <>
            {/* Hero */}
            <HeroSection onNavigate={navigateTo} />

            {/* Tournaments (Registration) */}
            <TournamentSection />

            {/* Payment Proof */}
            <PaymentSection />

            {/* Schedule */}
            <ScheduleSection />

            {/* Live Stream */}
            <LiveStreamSection />

            {/* Community */}
            <CommunitySection />

            {/* Member Status */}
            <MemberStatusSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <WhatsAppButton />

      {/* Toasts */}
      <Toaster
        theme="dark"
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(0.16 0.010 260)",
            border: "1px solid oklch(0.22 0.012 260)",
            color: "oklch(0.95 0.01 80)",
          },
        }}
      />
    </div>
  );
}

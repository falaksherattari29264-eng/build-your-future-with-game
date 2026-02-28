import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useIsAdmin } from "@/hooks/useQueries";
import { Crosshair, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navLinks = [
  { id: "home", label: "Home" },
  { id: "tournaments", label: "Tournaments" },
  { id: "schedule", label: "Schedule" },
  { id: "live", label: "Live Stream" },
  { id: "community", label: "Community" },
  { id: "status", label: "My Status" },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLoggedIn = loginStatus === "success";
  const isLoggingIn = loginStatus === "logging-in";

  const handleNav = (id: string) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-gaming-dark/96 backdrop-blur-md border-b border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
          : "bg-transparent"
      }`}
    >
      {/* Top accent bar — visible only when scrolled */}
      {isScrolled && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, oklch(0.72 0.18 50 / 0.7) 30%, oklch(0.72 0.18 50 / 0.9) 50%, oklch(0.72 0.18 50 / 0.7) 70%, transparent 100%)",
          }}
        />
      )}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-2 group"
            type="button"
          >
            <div className="w-9 h-9 relative">
              <img
                src="/assets/generated/ff-logo-transparent.dim_200x200.png"
                alt="BYFWG Logo"
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-200"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-black text-sm text-primary leading-none block">
                BYFWG
              </span>
              <span className="text-xs text-muted-foreground leading-none">
                Free Fire HZ
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                type="button"
                className={`relative px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] transition-all duration-200 rounded-sm ${
                  activeSection === link.id
                    ? "text-primary bg-primary/8"
                    : "text-foreground/45 hover:text-foreground/90 hover:bg-white/5"
                }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-2 bottom-0 h-[2px] bg-primary rounded-full"
                    style={{ boxShadow: "0 0 6px oklch(0.72 0.18 50 / 0.8)" }}
                  />
                )}
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button
                onClick={() => handleNav("admin")}
                type="button"
                className={`px-3 py-2 text-sm font-medium uppercase tracking-wider transition-all duration-200 rounded ${
                  activeSection === "admin"
                    ? "text-gaming-red"
                    : "text-gaming-red/60 hover:text-gaming-red"
                }`}
              >
                Admin
              </button>
            )}
          </div>

          {/* Auth Button */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded bg-gaming-dark-3 border border-gaming-orange/20">
                  <Crosshair className="w-3 h-3 text-primary" />
                  <span className="text-xs text-muted-foreground font-mono-code">
                    {identity?.getPrincipal().toString().slice(0, 8)}...
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => clear()}
                  className="text-xs border-gaming-orange/30 text-muted-foreground hover:text-destructive hover:border-destructive/50"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => login()}
                disabled={isLoggingIn}
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-orange text-xs font-bold uppercase tracking-wider"
              >
                {isLoggingIn ? "Connecting..." : "Login"}
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="md:hidden p-2 rounded text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-gaming-dark/98 border-b border-gaming-orange/20"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  type="button"
                  className={`block w-full text-left px-3 py-2.5 text-sm font-medium uppercase tracking-wider rounded transition-colors ${
                    activeSection === link.id
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-gaming-dark-3"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              {isAdmin && (
                <button
                  onClick={() => handleNav("admin")}
                  type="button"
                  className="block w-full text-left px-3 py-2.5 text-sm font-medium uppercase tracking-wider rounded text-gaming-red/80 hover:text-gaming-red"
                >
                  Admin Panel
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

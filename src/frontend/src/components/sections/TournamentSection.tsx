import type { TournamentMode } from "@/backend.d";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useRegister } from "@/hooks/useQueries";
import {
  CheckCircle2,
  Copy,
  Hash,
  Loader2,
  Phone,
  Target,
  Trophy,
  UserCircle,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

/* ── Mode card config with per-mode glow colors ─────────── */
const MODE_CARDS = [
  {
    mode: "SOLO" as const,
    icon: UserCircle,
    color: "text-gaming-blue",
    borderIdle: "border-gaming-blue/20",
    borderHover: "border-gaming-blue/60",
    bgColor: "bg-gaming-blue/10",
    glowColor: "oklch(0.62 0.22 280",
    desc: "1v1 ultimate headshot showdown. Only the best survive.",
  },
  {
    mode: "DUO" as const,
    icon: Users,
    color: "text-gaming-purple",
    borderIdle: "border-gaming-purple/20",
    borderHover: "border-gaming-purple/60",
    bgColor: "bg-gaming-purple/10",
    glowColor: "oklch(0.58 0.22 300",
    desc: "Team up with a partner and dominate together.",
  },
  {
    mode: "SQUAD" as const,
    icon: Users,
    color: "text-gaming-orange",
    borderIdle: "border-gaming-orange/20",
    borderHover: "border-gaming-orange/60",
    bgColor: "bg-gaming-orange/10",
    glowColor: "oklch(0.72 0.18 50",
    desc: "4-player squads competing for ultimate glory.",
  },
] as const;

export function TournamentSection() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const isLoggingIn = loginStatus === "logging-in";

  const [form, setForm] = useState({
    playerName: "",
    teamName: "",
    inGameId: "",
    contactNumber: "",
    mode: "" as TournamentMode | "",
  });

  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const registerMutation = useRegister();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.playerName ||
      !form.teamName ||
      !form.inGameId ||
      !form.contactNumber ||
      !form.mode
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const regId = await registerMutation.mutateAsync({
        inGameId: form.inGameId,
        playerName: form.playerName,
        teamName: form.teamName,
        contactNumber: form.contactNumber,
        mode: form.mode as TournamentMode,
      });

      setRegistrationId(regId);
      const saved = JSON.parse(
        localStorage.getItem("byfwg_registrations") || "[]",
      );
      saved.push(regId);
      localStorage.setItem("byfwg_registrations", JSON.stringify(saved));
      toast.success("Registration successful! Save your Registration ID.");
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  };

  const copyRegId = () => {
    if (registrationId) {
      navigator.clipboard.writeText(registrationId);
      toast.success("Registration ID copied!");
    }
  };

  return (
    <section id="tournaments" className="py-24 relative">
      <div className="absolute inset-0 bg-mesh pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ── Section header ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-sm bg-primary/10 border-l-2 border-primary">
            <Trophy className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Join the Battle
            </span>
          </div>
          <h2 className="section-title text-foreground mb-2">
            Tournament{" "}
            <span className="text-primary glow-text-orange">Registration</span>
          </h2>
          <div className="section-accent-line" />
          <p className="text-foreground/55 max-w-md mx-auto mt-4 text-sm sm:text-base">
            Choose your mode and register for the next weekly tournament.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* ── Mode selector cards ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-3"
          >
            {MODE_CARDS.map(
              ({
                mode,
                icon: Icon,
                color,
                borderIdle,
                borderHover,
                bgColor,
                glowColor,
                desc,
              }) => {
                const isSelected = form.mode === mode.toLowerCase();
                return (
                  <motion.div
                    key={mode}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <Card
                      className={`card-elevated cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? `${borderHover}`
                          : `${borderIdle} hover:${borderHover}`
                      }`}
                      style={
                        isSelected
                          ? {
                              boxShadow: `0 0 0 1px ${glowColor} / 0.3) inset, 0 0 20px ${glowColor} / 0.15), 0 4px 16px rgba(0,0,0,0.4)`,
                              borderColor: `${glowColor} / 0.5)`,
                            }
                          : undefined
                      }
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          mode: mode.toLowerCase() as TournamentMode,
                        }))
                      }
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-lg ${bgColor} border ${isSelected ? borderHover : borderIdle} flex items-center justify-center flex-shrink-0 transition-colors duration-200`}
                        >
                          <Icon className={`w-6 h-6 ${color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div
                            className={`font-display font-black text-sm uppercase tracking-wider ${color} mb-0.5`}
                          >
                            {mode} Mode
                          </div>
                          <p className="text-xs text-foreground/55 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className={`w-5 h-5 rounded-full ${bgColor} border ${borderHover} flex items-center justify-center flex-shrink-0`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full ${color.replace("text-", "bg-")}`}
                            />
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              },
            )}

            {/* Payment steps card */}
            <Card className="card-elevated border-gaming-amber/20 mt-2">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4 h-4 text-gaming-amber flex-shrink-0" />
                  <h4 className="font-display font-black text-xs uppercase tracking-[0.15em] text-gaming-amber">
                    How to Join
                  </h4>
                </div>
                <ol className="space-y-2">
                  {[
                    "Fill in the registration form",
                    "Note your Registration ID",
                    "Transfer entry fee via banking",
                    "Submit payment screenshot",
                    "Get admin approval (24h)",
                  ].map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-xs text-foreground/55"
                    >
                      <span className="w-4 h-4 rounded-sm bg-gaming-amber/15 border border-gaming-amber/20 text-gaming-amber font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </motion.div>

          {/* ── Registration form ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {registrationId ? (
              /* ── Success state */
              <Card
                className="card-elevated border-gaming-green/40"
                style={{
                  boxShadow:
                    "0 0 30px oklch(0.62 0.18 150 / 0.12), 0 4px 16px rgba(0,0,0,0.4)",
                }}
              >
                <CardContent className="p-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-14 h-14 rounded-full bg-gaming-green/15 border border-gaming-green/30 flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle2 className="w-7 h-7 text-gaming-green" />
                  </motion.div>
                  <h3 className="font-display font-black text-xl uppercase text-gaming-green mb-2 tracking-wide">
                    Registered!
                  </h3>
                  <p className="text-foreground/55 text-sm mb-6 max-w-xs mx-auto">
                    Save your ID below — you need it for payment proof and
                    membership checks.
                  </p>
                  <div className="bg-gaming-dark rounded-lg p-4 mb-4 border border-gaming-green/25">
                    <div className="text-[10px] text-foreground/40 uppercase tracking-[0.15em] mb-1.5">
                      Registration ID
                    </div>
                    <div className="font-mono-code text-gaming-green text-sm break-all leading-relaxed">
                      {registrationId}
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={copyRegId}
                      variant="outline"
                      className="border-gaming-green/40 text-gaming-green hover:bg-gaming-green/10 hover:border-gaming-green/60 w-full mb-3 font-bold uppercase tracking-wider text-xs h-10"
                    >
                      <Copy className="w-3.5 h-3.5 mr-2" />
                      Copy Registration ID
                    </Button>
                  </motion.div>
                  <Button
                    onClick={() => setRegistrationId(null)}
                    variant="ghost"
                    className="text-foreground/40 text-xs hover:text-foreground/70"
                  >
                    Register Another Player
                  </Button>
                </CardContent>
              </Card>
            ) : (
              /* ── Form */
              <Card
                className="card-elevated border-border"
                style={{
                  boxShadow:
                    "0 0 0 1px oklch(0.72 0.18 50 / 0.04) inset, 0 4px 20px rgba(0,0,0,0.45)",
                }}
              >
                <CardHeader className="pb-2 border-b border-border">
                  <CardTitle className="font-display font-black uppercase text-base flex items-center gap-2.5 tracking-wide">
                    <Hash className="w-4 h-4 text-primary flex-shrink-0" />
                    Player Registration
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-5">
                  {!isLoggedIn ? (
                    <div className="text-center py-10">
                      <div
                        className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4"
                        style={{
                          boxShadow: "0 0 20px oklch(0.72 0.18 50 / 0.1)",
                        }}
                      >
                        <UserCircle className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-display font-black uppercase text-base text-foreground mb-2 tracking-wide">
                        Login Required
                      </h3>
                      <p className="text-sm text-foreground/50 mb-6">
                        Connect your identity to register for tournaments.
                      </p>
                      <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <Button
                          onClick={() => login()}
                          disabled={isLoggingIn}
                          className="h-11 px-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-orange font-bold uppercase tracking-[0.12em] text-sm"
                        >
                          {isLoggingIn ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Connecting...
                            </>
                          ) : (
                            "Login to Register"
                          )}
                        </Button>
                      </motion.div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label className="text-[10px] uppercase tracking-[0.15em] text-foreground/45 font-bold">
                            Player Name *
                          </Label>
                          <Input
                            value={form.playerName}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                playerName: e.target.value,
                              }))
                            }
                            placeholder="Your name"
                            className="bg-gaming-dark border-border focus:border-primary h-10 text-sm"
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-[10px] uppercase tracking-[0.15em] text-foreground/45 font-bold">
                            Team Name *
                          </Label>
                          <Input
                            value={form.teamName}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                teamName: e.target.value,
                              }))
                            }
                            placeholder="Your team"
                            className="bg-gaming-dark border-border focus:border-primary h-10 text-sm"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase tracking-[0.15em] text-foreground/45 font-bold">
                          Free Fire UID *
                        </Label>
                        <Input
                          value={form.inGameId}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, inGameId: e.target.value }))
                          }
                          placeholder="e.g. 1234567890"
                          className="bg-gaming-dark border-border focus:border-primary font-mono-code h-10 text-sm"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase tracking-[0.15em] text-foreground/45 font-bold">
                          WhatsApp Number *
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                          <Input
                            value={form.contactNumber}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                contactNumber: e.target.value,
                              }))
                            }
                            placeholder="e.g. 60123456789"
                            className="bg-gaming-dark border-border focus:border-primary pl-10 h-10 text-sm"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase tracking-[0.15em] text-foreground/45 font-bold">
                          Tournament Mode *
                        </Label>
                        <Select
                          value={form.mode}
                          onValueChange={(v) =>
                            setForm((f) => ({
                              ...f,
                              mode: v as TournamentMode,
                            }))
                          }
                        >
                          <SelectTrigger className="bg-gaming-dark border-border focus:border-primary h-10 text-sm">
                            <SelectValue placeholder="Select mode" />
                          </SelectTrigger>
                          <SelectContent className="bg-gaming-dark-2 border-border">
                            <SelectItem value="solo">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gaming-blue" />
                                Solo Mode
                              </div>
                            </SelectItem>
                            <SelectItem value="duo">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gaming-purple" />
                                Duo Mode
                              </div>
                            </SelectItem>
                            <SelectItem value="squad">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gaming-orange" />
                                Squad Mode
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="pt-1"
                      >
                        <Button
                          type="submit"
                          disabled={registerMutation.isPending}
                          className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-orange hover:shadow-[0_0_24px_oklch(0.72_0.18_50/0.5),0_0_48px_oklch(0.72_0.18_50/0.25)] font-bold uppercase tracking-[0.12em] text-sm transition-all duration-200 border border-primary/50"
                        >
                          {registerMutation.isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Registering...
                            </>
                          ) : (
                            <>
                              <Trophy className="w-4 h-4 mr-2" />
                              Register for Tournament
                            </>
                          )}
                        </Button>
                      </motion.div>
                    </form>
                  )}
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

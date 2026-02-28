import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useMembershipActive, useMembershipStatus } from "@/hooks/useQueries";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  RefreshCw,
  Shield,
  User,
  Users,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function MemberStatusDisplay({ registrationId }: { registrationId: string }) {
  const {
    data: statusData,
    isLoading,
    refetch,
  } = useMembershipStatus(registrationId);
  const { data: isActive } = useMembershipActive(registrationId);

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-10 w-full bg-gaming-dark-3" />
        <Skeleton className="h-10 w-3/4 bg-gaming-dark-3" />
        <Skeleton className="h-10 w-1/2 bg-gaming-dark-3" />
      </div>
    );
  }

  if (!statusData || (!statusData.member && !statusData.paymentProof)) {
    return (
      <div className="text-center py-8">
        <Shield className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
        <p className="text-muted-foreground text-sm">
          No membership found for this ID.
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Make sure you've registered and submitted payment proof.
        </p>
      </div>
    );
  }

  const { member, paymentProof } = statusData;
  const expiryDate = member
    ? new Date(Number(member.expiresTimestamp) / 1_000_000)
    : null;
  const now = new Date();
  const daysLeft = expiryDate
    ? Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="space-y-4">
      {/* Status Badge */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Membership Status</span>
        {member ? (
          isActive ? (
            <Badge className="bg-gaming-green/20 text-gaming-green border-gaming-green/40 gap-1 shadow-glow-green">
              <CheckCircle2 className="w-3 h-3" />
              ACTIVE
            </Badge>
          ) : (
            <Badge className="bg-destructive/20 text-destructive border-destructive/40 gap-1">
              <XCircle className="w-3 h-3" />
              EXPIRED
            </Badge>
          )
        ) : paymentProof ? (
          <Badge className="bg-gaming-amber/20 text-gaming-amber border-gaming-amber/40 gap-1">
            <Clock className="w-3 h-3" />
            PENDING
          </Badge>
        ) : (
          <Badge variant="secondary">NOT REGISTERED</Badge>
        )}
      </div>

      {member && (
        <>
          <div className="bg-gaming-dark-3 rounded-lg p-4 space-y-3 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-bold text-foreground">
                  {member.playerName}
                </div>
                <div className="text-xs text-muted-foreground">Player</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gaming-orange/10 border border-gaming-orange/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-gaming-orange" />
              </div>
              <div>
                <div className="font-bold text-foreground">
                  {member.teamName}
                </div>
                <div className="text-xs text-muted-foreground">Team</div>
              </div>
            </div>
            {expiryDate && (
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isActive
                      ? "bg-gaming-green/10 border border-gaming-green/20"
                      : "bg-destructive/10 border border-destructive/20"
                  }`}
                >
                  <Calendar
                    className={`w-5 h-5 ${isActive ? "text-gaming-green" : "text-destructive"}`}
                  />
                </div>
                <div>
                  <div
                    className={`font-bold ${isActive ? "text-gaming-green" : "text-destructive"}`}
                  >
                    {expiryDate.toLocaleDateString("en-MY", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {isActive
                      ? daysLeft > 0
                        ? `${daysLeft} days remaining`
                        : "Expires today"
                      : "Expired"}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Progress bar for days remaining */}
          {isActive && daysLeft > 0 && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Time Remaining</span>
                <span>{daysLeft}/7 days</span>
              </div>
              <div className="h-2 bg-gaming-dark-3 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gaming-green rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, (daysLeft / 7) * 100)}%`,
                    boxShadow: "0 0 8px oklch(0.62 0.18 150 / 0.5)",
                  }}
                />
              </div>
            </div>
          )}
        </>
      )}

      {!member && paymentProof && (
        <div className="bg-gaming-dark-3 rounded-lg p-4 border border-border">
          <p className="text-sm text-muted-foreground">
            Payment proof submitted on{" "}
            {new Date(
              Number(paymentProof.timestamp) / 1_000_000,
            ).toLocaleDateString()}
            .
          </p>
          <p className="text-sm text-gaming-amber mt-1">
            {paymentProof.status === "pending"
              ? "Awaiting admin approval. Membership will activate once approved."
              : paymentProof.status === "rejected"
                ? "Payment was rejected. Please contact support."
                : "Approved!"}
          </p>
        </div>
      )}

      <Button
        onClick={() => refetch()}
        variant="outline"
        size="sm"
        className="w-full border-border text-muted-foreground hover:text-foreground"
      >
        <RefreshCw className="w-3 h-3 mr-1.5" />
        Refresh Status
      </Button>
    </div>
  );
}

export function MemberStatusSection() {
  const savedIds = JSON.parse(
    localStorage.getItem("byfwg_registrations") || "[]",
  ) as string[];
  const [inputId, setInputId] = useState("");
  const [activeId, setActiveId] = useState(savedIds[savedIds.length - 1] || "");
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = () => {
    if (!inputId.trim()) {
      toast.error("Please enter a Registration ID");
      return;
    }
    setIsChecking(true);
    setActiveId(inputId.trim());
    setTimeout(() => setIsChecking(false), 500);
  };

  return (
    <section id="status" className="py-20 relative">
      <div className="absolute inset-0 bg-mesh pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-sm bg-gaming-blue/10 border-l-2 border-gaming-blue">
            <Shield className="w-3.5 h-3.5 text-gaming-blue flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gaming-blue">
              Member Access
            </span>
          </div>
          <h2 className="section-title text-foreground mb-2">
            Membership{" "}
            <span
              className="text-gaming-blue"
              style={{
                textShadow:
                  "0 0 20px oklch(0.62 0.22 280 / 0.5), 0 0 40px oklch(0.62 0.22 280 / 0.2)",
              }}
            >
              Status
            </span>
          </h2>
          <div
            className="section-accent-line"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.62 0.22 280), transparent)",
            }}
          />
          <p className="text-foreground/50 max-w-md mx-auto mt-4 text-sm">
            Check your 7-day tournament membership. Active members get access to
            all weekly tournaments.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-lg mx-auto"
        >
          <Card className="bg-gaming-dark-2 border border-border shadow-card-dark">
            <CardHeader className="pb-4">
              <CardTitle className="font-display font-black uppercase text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-gaming-blue" />
                Check Membership
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex gap-2">
                <Input
                  value={inputId}
                  onChange={(e) => setInputId(e.target.value)}
                  placeholder="Enter Registration ID"
                  className="bg-gaming-dark-3 border-border focus:border-gaming-blue font-mono-code text-sm"
                  onKeyDown={(e) => e.key === "Enter" && handleCheck()}
                />
                <Button
                  onClick={handleCheck}
                  disabled={isChecking}
                  className="bg-gaming-blue text-white hover:bg-gaming-blue/90 flex-shrink-0 px-4"
                >
                  {isChecking ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Check"
                  )}
                </Button>
              </div>

              {/* Saved IDs */}
              {savedIds.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    Recent Registrations
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {savedIds.slice(-3).map((id) => (
                      <button
                        key={id}
                        onClick={() => {
                          setInputId(id);
                          setActiveId(id);
                        }}
                        type="button"
                        className="text-xs font-mono-code px-2 py-1 rounded bg-gaming-dark-3 border border-border hover:border-gaming-blue/40 text-muted-foreground hover:text-gaming-blue transition-colors"
                      >
                        {id.slice(0, 12)}...
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeId && <MemberStatusDisplay registrationId={activeId} />}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

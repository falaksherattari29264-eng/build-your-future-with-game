import { DayOfWeek, TournamentMode } from "@/backend.d";
import type { CommunityInfo, ScheduleEntry, StreamInfo } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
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
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useAllPaymentProofs,
  useAllRegistrations,
  useApprovePaymentProof,
  useCommunityInfo,
  useRejectPaymentProof,
  useSetCommunityInfo,
  useSetScheduleEntry,
  useSetStreamInfo,
  useStreamInfo,
} from "@/hooks/useQueries";
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Globe,
  Loader2,
  Plus,
  Save,
  Shield,
  Tv,
  Users,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

/* ─── Registrations Tab ────────────────────────────────────── */
function RegistrationsTab() {
  const { data: registrations, isLoading } = useAllRegistrations();

  const modeColors: Record<TournamentMode, string> = {
    [TournamentMode.solo]: "text-gaming-blue",
    [TournamentMode.duo]: "text-gaming-purple",
    [TournamentMode.squad]: "text-gaming-orange",
  };

  return (
    <Card className="bg-gaming-dark-2 border-border">
      <CardHeader className="pb-3">
        <CardTitle className="font-display font-black uppercase text-base flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          All Registrations ({registrations?.length ?? 0})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-4 space-y-2">
            {["rs1", "rs2", "rs3", "rs4"].map((id) => (
              <Skeleton key={id} className="h-10 w-full bg-gaming-dark-3" />
            ))}
          </div>
        ) : !registrations?.length ? (
          <div className="text-center py-10 text-muted-foreground">
            <Users className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No registrations yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs uppercase text-muted-foreground">
                    Player
                  </TableHead>
                  <TableHead className="text-xs uppercase text-muted-foreground">
                    Team
                  </TableHead>
                  <TableHead className="text-xs uppercase text-muted-foreground">
                    Game ID
                  </TableHead>
                  <TableHead className="text-xs uppercase text-muted-foreground">
                    Mode
                  </TableHead>
                  <TableHead className="text-xs uppercase text-muted-foreground">
                    Contact
                  </TableHead>
                  <TableHead className="text-xs uppercase text-muted-foreground">
                    Date
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.map((reg) => (
                  <TableRow
                    key={reg.id}
                    className="border-border hover:bg-gaming-dark-3/50"
                  >
                    <TableCell className="text-sm">{reg.playerName}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {reg.teamName}
                    </TableCell>
                    <TableCell className="text-xs font-mono-code text-muted-foreground">
                      {reg.inGameId}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs font-bold uppercase ${modeColors[reg.tournamentMode]}`}
                      >
                        {reg.tournamentMode}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {reg.contactNumber}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {new Date(
                        Number(reg.timestamp) / 1_000_000,
                      ).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ─── Payment Proofs Tab ────────────────────────────────────── */
function PaymentProofsTab() {
  const { data: proofs, isLoading } = useAllPaymentProofs();
  const approveMutation = useApprovePaymentProof();
  const rejectMutation = useRejectPaymentProof();
  const [notes, setNotes] = useState<Record<string, string>>({});

  const handleApprove = async (registrationId: string) => {
    try {
      await approveMutation.mutateAsync({
        registrationId,
        note: notes[registrationId] || "Approved",
      });
      toast.success("Payment approved! 7-day membership activated.");
    } catch {
      toast.error("Failed to approve payment");
    }
  };

  const handleReject = async (registrationId: string) => {
    if (!notes[registrationId]) {
      toast.error("Please provide a rejection reason");
      return;
    }
    try {
      await rejectMutation.mutateAsync({
        registrationId,
        note: notes[registrationId],
      });
      toast.success("Payment rejected.");
    } catch {
      toast.error("Failed to reject payment");
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-gaming-green/20 text-gaming-green border-gaming-green/40 text-xs gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive/20 text-destructive border-destructive/40 text-xs gap-1">
            <XCircle className="w-3 h-3" />
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge className="bg-gaming-amber/20 text-gaming-amber border-gaming-amber/40 text-xs gap-1">
            <Clock className="w-3 h-3" />
            Pending
          </Badge>
        );
    }
  };

  return (
    <Card className="bg-gaming-dark-2 border-border">
      <CardHeader className="pb-3">
        <CardTitle className="font-display font-black uppercase text-base flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-gaming-green" />
          Payment Proofs ({proofs?.length ?? 0})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-4 space-y-2">
            {["ps1", "ps2", "ps3"].map((id) => (
              <Skeleton key={id} className="h-24 w-full bg-gaming-dark-3" />
            ))}
          </div>
        ) : !proofs?.length ? (
          <div className="text-center py-10 text-muted-foreground">
            <CreditCard className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No payment proofs submitted yet</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {proofs.map((proof) => (
              <div key={proof.registrationId} className="p-4 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="font-mono-code text-xs text-muted-foreground">
                    {proof.registrationId.slice(0, 20)}...
                  </div>
                  {getStatusBadge(proof.status)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Submitted:{" "}
                  {new Date(
                    Number(proof.timestamp) / 1_000_000,
                  ).toLocaleString()}
                </div>
                {proof.note && (
                  <div className="text-xs text-foreground bg-gaming-dark-3 rounded p-2">
                    Note: {proof.note}
                  </div>
                )}
                {/* Screenshot preview */}
                <div className="flex gap-2 items-center">
                  <a
                    href={proof.blob.getDirectURL()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gaming-blue hover:underline"
                  >
                    View Screenshot
                  </a>
                </div>
                {proof.status === "pending" && (
                  <div className="flex gap-2 flex-wrap">
                    <Input
                      value={notes[proof.registrationId] || ""}
                      onChange={(e) =>
                        setNotes((n) => ({
                          ...n,
                          [proof.registrationId]: e.target.value,
                        }))
                      }
                      placeholder="Note (optional for approve, required for reject)"
                      className="flex-1 min-w-0 bg-gaming-dark-3 border-border text-sm h-8"
                    />
                    <Button
                      size="sm"
                      onClick={() => handleApprove(proof.registrationId)}
                      disabled={approveMutation.isPending}
                      className="bg-gaming-green text-gaming-dark hover:bg-gaming-green/90 text-xs"
                    >
                      {approveMutation.isPending ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <>
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Approve
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleReject(proof.registrationId)}
                      disabled={rejectMutation.isPending}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10 text-xs"
                    >
                      {rejectMutation.isPending ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <>
                          <XCircle className="w-3 h-3 mr-1" /> Reject
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ─── Schedule Tab ──────────────────────────────────────────── */
function ScheduleTab() {
  const setScheduleMutation = useSetScheduleEntry();
  const [entryId, setEntryId] = useState("");
  const [entry, setEntry] = useState<Partial<ScheduleEntry>>({
    dayOfWeek: DayOfWeek.saturday,
    timeOfDay: "20:00",
    tournamentMode: TournamentMode.squad,
    mapName: "Bermuda",
    prizePool: BigInt(100),
    maxSlots: BigInt(32),
  });

  const handleSave = async () => {
    if (!entryId.trim()) {
      toast.error("Please enter an entry ID");
      return;
    }
    if (
      !entry.dayOfWeek ||
      !entry.timeOfDay ||
      !entry.tournamentMode ||
      !entry.mapName
    ) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      await setScheduleMutation.mutateAsync({
        id: entryId,
        entry: entry as ScheduleEntry,
      });
      toast.success("Schedule entry saved!");
      setEntryId("");
    } catch {
      toast.error("Failed to save schedule entry");
    }
  };

  return (
    <Card className="bg-gaming-dark-2 border-border">
      <CardHeader className="pb-3">
        <CardTitle className="font-display font-black uppercase text-base flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gaming-amber" />
          Manage Schedule
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5 col-span-2 sm:col-span-1">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Entry ID *
            </Label>
            <Input
              value={entryId}
              onChange={(e) => setEntryId(e.target.value)}
              placeholder="e.g. sat-squad-1"
              className="bg-gaming-dark-3 border-border font-mono-code text-sm"
            />
          </div>
          <div className="space-y-1.5 col-span-2 sm:col-span-1">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Day *
            </Label>
            <Select
              value={entry.dayOfWeek}
              onValueChange={(v) =>
                setEntry((e) => ({ ...e, dayOfWeek: v as DayOfWeek }))
              }
            >
              <SelectTrigger className="bg-gaming-dark-3 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gaming-dark-2 border-border">
                {Object.values(DayOfWeek).map((d) => (
                  <SelectItem key={d} value={d} className="capitalize">
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Time *
            </Label>
            <Input
              type="time"
              value={entry.timeOfDay}
              onChange={(e) =>
                setEntry((en) => ({ ...en, timeOfDay: e.target.value }))
              }
              className="bg-gaming-dark-3 border-border"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Mode *
            </Label>
            <Select
              value={entry.tournamentMode}
              onValueChange={(v) =>
                setEntry((en) => ({
                  ...en,
                  tournamentMode: v as TournamentMode,
                }))
              }
            >
              <SelectTrigger className="bg-gaming-dark-3 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gaming-dark-2 border-border">
                <SelectItem value="solo">Solo</SelectItem>
                <SelectItem value="duo">Duo</SelectItem>
                <SelectItem value="squad">Squad</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Map Name *
            </Label>
            <Input
              value={entry.mapName}
              onChange={(e) =>
                setEntry((en) => ({ ...en, mapName: e.target.value }))
              }
              placeholder="e.g. Bermuda"
              className="bg-gaming-dark-3 border-border"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Prize Pool (RM) *
            </Label>
            <Input
              type="number"
              value={entry.prizePool?.toString()}
              onChange={(e) =>
                setEntry((en) => ({
                  ...en,
                  prizePool: BigInt(e.target.value || "0"),
                }))
              }
              className="bg-gaming-dark-3 border-border"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Max Slots *
            </Label>
            <Input
              type="number"
              value={entry.maxSlots?.toString()}
              onChange={(e) =>
                setEntry((en) => ({
                  ...en,
                  maxSlots: BigInt(e.target.value || "0"),
                }))
              }
              className="bg-gaming-dark-3 border-border"
            />
          </div>
        </div>
        <Button
          onClick={handleSave}
          disabled={setScheduleMutation.isPending}
          className="w-full bg-gaming-amber text-gaming-dark hover:bg-gaming-amber/90 font-bold uppercase"
        >
          {setScheduleMutation.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          Save Schedule Entry
        </Button>
      </CardContent>
    </Card>
  );
}

/* ─── Stream Tab ────────────────────────────────────────────── */
function StreamTab() {
  const { data: existingStream } = useStreamInfo();
  const setStreamMutation = useSetStreamInfo();
  const [stream, setStream] = useState<StreamInfo>({
    youtubeId: existingStream?.youtubeId || "",
    channelName: existingStream?.channelName || "",
    description: existingStream?.description || "",
    isActive: existingStream?.isActive ?? false,
  });

  const handleSave = async () => {
    try {
      await setStreamMutation.mutateAsync(stream);
      toast.success("Stream info updated!");
    } catch {
      toast.error("Failed to update stream info");
    }
  };

  return (
    <Card className="bg-gaming-dark-2 border-border">
      <CardHeader className="pb-3">
        <CardTitle className="font-display font-black uppercase text-base flex items-center gap-2">
          <Tv className="w-4 h-4 text-destructive" />
          Live Stream Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">
            YouTube Video ID
          </Label>
          <Input
            value={stream.youtubeId}
            onChange={(e) =>
              setStream((s) => ({ ...s, youtubeId: e.target.value }))
            }
            placeholder="e.g. dQw4w9WgXcQ"
            className="bg-gaming-dark-3 border-border font-mono-code text-sm"
          />
          <p className="text-xs text-muted-foreground">
            The ID from https://youtube.com/watch?v=<strong>ID</strong>
          </p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">
            Channel Name
          </Label>
          <Input
            value={stream.channelName}
            onChange={(e) =>
              setStream((s) => ({ ...s, channelName: e.target.value }))
            }
            placeholder="Your YouTube channel name"
            className="bg-gaming-dark-3 border-border"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">
            Description
          </Label>
          <Textarea
            value={stream.description}
            onChange={(e) =>
              setStream((s) => ({ ...s, description: e.target.value }))
            }
            placeholder="Stream description..."
            className="bg-gaming-dark-3 border-border resize-none"
            rows={3}
          />
        </div>
        <div className="flex items-center gap-3">
          <Switch
            checked={stream.isActive}
            onCheckedChange={(v) => setStream((s) => ({ ...s, isActive: v }))}
            id="stream-active"
          />
          <Label htmlFor="stream-active" className="text-sm">
            Stream is currently{" "}
            <span
              className={
                stream.isActive ? "text-gaming-green" : "text-muted-foreground"
              }
            >
              {stream.isActive ? "LIVE" : "offline"}
            </span>
          </Label>
        </div>
        <Button
          onClick={handleSave}
          disabled={setStreamMutation.isPending}
          className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 font-bold uppercase"
        >
          {setStreamMutation.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          Save Stream Info
        </Button>
      </CardContent>
    </Card>
  );
}

/* ─── Community Info Tab ────────────────────────────────────── */
function CommunityInfoTab() {
  const { data: existingInfo } = useCommunityInfo();
  const setInfoMutation = useSetCommunityInfo();
  const [info, setInfo] = useState<CommunityInfo>({
    rulesText: existingInfo?.rulesText || "",
    prizePoolDescription: existingInfo?.prizePoolDescription || "",
    tournamentDescription: existingInfo?.tournamentDescription || "",
  });

  const handleSave = async () => {
    try {
      await setInfoMutation.mutateAsync(info);
      toast.success("Community info updated!");
    } catch {
      toast.error("Failed to update community info");
    }
  };

  return (
    <Card className="bg-gaming-dark-2 border-border">
      <CardHeader className="pb-3">
        <CardTitle className="font-display font-black uppercase text-base flex items-center gap-2">
          <Globe className="w-4 h-4 text-gaming-purple" />
          Community Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">
            Tournament Description
          </Label>
          <Textarea
            value={info.tournamentDescription}
            onChange={(e) =>
              setInfo((i) => ({ ...i, tournamentDescription: e.target.value }))
            }
            placeholder="Describe your tournament community..."
            className="bg-gaming-dark-3 border-border resize-none"
            rows={4}
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">
            Tournament Rules
          </Label>
          <Textarea
            value={info.rulesText}
            onChange={(e) =>
              setInfo((i) => ({ ...i, rulesText: e.target.value }))
            }
            placeholder="Enter tournament rules (one per line)..."
            className="bg-gaming-dark-3 border-border resize-none"
            rows={6}
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">
            Prize Pool Description
          </Label>
          <Textarea
            value={info.prizePoolDescription}
            onChange={(e) =>
              setInfo((i) => ({ ...i, prizePoolDescription: e.target.value }))
            }
            placeholder="Describe prize pool details..."
            className="bg-gaming-dark-3 border-border resize-none"
            rows={4}
          />
        </div>
        <Button
          onClick={handleSave}
          disabled={setInfoMutation.isPending}
          className="w-full bg-gaming-purple text-white hover:bg-gaming-purple/90 font-bold uppercase"
        >
          {setInfoMutation.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          Save Community Info
        </Button>
      </CardContent>
    </Card>
  );
}

/* ─── Admin Panel Main ──────────────────────────────────────── */
export function AdminPanel() {
  return (
    <section id="admin" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 border border-destructive/30 mb-4">
            <Shield className="w-4 h-4 text-destructive" />
            <span className="text-xs font-bold uppercase tracking-widest text-destructive">
              Admin Access
            </span>
          </div>
          <h2 className="section-title text-foreground">
            Admin <span className="text-destructive glow-text-red">Panel</span>
          </h2>
        </motion.div>

        <Tabs defaultValue="registrations">
          <TabsList className="bg-gaming-dark-2 border border-border mb-6 flex-wrap h-auto gap-1 p-1">
            <TabsTrigger
              value="registrations"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs uppercase tracking-wider"
            >
              <Users className="w-3 h-3 mr-1.5" />
              Registrations
            </TabsTrigger>
            <TabsTrigger
              value="payments"
              className="data-[state=active]:bg-gaming-green data-[state=active]:text-gaming-dark text-xs uppercase tracking-wider"
            >
              <CreditCard className="w-3 h-3 mr-1.5" />
              Payments
            </TabsTrigger>
            <TabsTrigger
              value="schedule"
              className="data-[state=active]:bg-gaming-amber data-[state=active]:text-gaming-dark text-xs uppercase tracking-wider"
            >
              <Calendar className="w-3 h-3 mr-1.5" />
              Schedule
            </TabsTrigger>
            <TabsTrigger
              value="stream"
              className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground text-xs uppercase tracking-wider"
            >
              <Tv className="w-3 h-3 mr-1.5" />
              Stream
            </TabsTrigger>
            <TabsTrigger
              value="community"
              className="data-[state=active]:bg-gaming-purple data-[state=active]:text-white text-xs uppercase tracking-wider"
            >
              <Globe className="w-3 h-3 mr-1.5" />
              Community
            </TabsTrigger>
          </TabsList>

          <TabsContent value="registrations">
            <RegistrationsTab />
          </TabsContent>
          <TabsContent value="payments">
            <PaymentProofsTab />
          </TabsContent>
          <TabsContent value="schedule">
            <ScheduleTab />
          </TabsContent>
          <TabsContent value="stream">
            <StreamTab />
          </TabsContent>
          <TabsContent value="community">
            <CommunityInfoTab />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

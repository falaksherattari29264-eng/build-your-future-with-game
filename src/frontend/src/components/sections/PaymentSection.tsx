import { ExternalBlob } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import {
  usePaymentProofStatus,
  useSubmitPaymentProof,
} from "@/hooks/useQueries";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Image,
  Loader2,
  RefreshCw,
  Upload,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export function PaymentSection() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";

  // Pre-fill from localStorage
  const savedIds = JSON.parse(
    localStorage.getItem("byfwg_registrations") || "[]",
  ) as string[];
  const [registrationId, setRegistrationId] = useState(
    savedIds[savedIds.length - 1] || "",
  );
  const [checkId, setCheckId] = useState(savedIds[savedIds.length - 1] || "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const submitMutation = useSubmitPaymentProof();
  const {
    data: proofStatus,
    refetch: refetchStatus,
    isLoading: isLoadingStatus,
  } = usePaymentProofStatus(checkId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be under 5MB");
      return;
    }
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registrationId.trim()) {
      toast.error("Please enter your Registration ID");
      return;
    }
    if (!selectedFile) {
      toast.error("Please select a payment screenshot");
      return;
    }

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });

      await submitMutation.mutateAsync({ registrationId, blob });
      toast.success("Payment proof submitted! Awaiting admin verification.");
      setSelectedFile(null);
      setPreviewUrl(null);
      setUploadProgress(0);
      setCheckId(registrationId);
    } catch {
      toast.error("Submission failed. Please try again.");
      setUploadProgress(0);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-gaming-green/20 text-gaming-green border-gaming-green/40 gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive/20 text-destructive border-destructive/40 gap-1">
            <XCircle className="w-3 h-3" />
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge className="bg-gaming-amber/20 text-gaming-amber border-gaming-amber/40 gap-1">
            <Clock className="w-3 h-3" />
            Pending Review
          </Badge>
        );
    }
  };

  return (
    <section className="py-20 relative bg-gaming-dark-2/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-sm bg-gaming-green/10 border-l-2 border-gaming-green">
            <CreditCard className="w-3.5 h-3.5 text-gaming-green flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gaming-green">
              Payment Verification
            </span>
          </div>
          <h2 className="section-title text-foreground mb-2">
            Submit{" "}
            <span
              className="text-gaming-green"
              style={{
                textShadow:
                  "0 0 20px oklch(0.62 0.18 150 / 0.5), 0 0 40px oklch(0.62 0.18 150 / 0.2)",
              }}
            >
              Payment Proof
            </span>
          </h2>
          <div
            className="section-accent-line"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.62 0.18 150), transparent)",
            }}
          />
          <p className="text-foreground/50 max-w-md mx-auto mt-4 text-sm">
            Upload your payment screenshot for manual verification by our admin
            team.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Submit form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-gaming-dark-2 border border-border shadow-card-dark">
              <CardHeader className="pb-4">
                <CardTitle className="font-display font-black uppercase text-lg flex items-center gap-2">
                  <Upload className="w-5 h-5 text-gaming-green" />
                  Upload Screenshot
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!isLoggedIn ? (
                  <div className="text-center py-8">
                    <CreditCard className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm mb-4">
                      Login to submit payment proof
                    </p>
                    <Button
                      onClick={() => login()}
                      className="bg-gaming-green text-gaming-dark hover:bg-gaming-green/90 font-bold uppercase"
                    >
                      Login to Submit
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                        Registration ID *
                      </Label>
                      <Input
                        value={registrationId}
                        onChange={(e) => setRegistrationId(e.target.value)}
                        placeholder="Your registration ID"
                        className="bg-gaming-dark-3 border-border focus:border-gaming-green font-mono-code text-sm"
                        required
                      />
                    </div>

                    {/* File upload */}
                    <div className="space-y-1.5">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                        Payment Screenshot *
                      </Label>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full relative border-2 border-dashed rounded-lg p-4 cursor-pointer transition-colors text-left ${
                          selectedFile
                            ? "border-gaming-green/50 bg-gaming-green/5"
                            : "border-border hover:border-gaming-green/30 hover:bg-gaming-green/5"
                        }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        {previewUrl ? (
                          <div className="relative">
                            <img
                              src={previewUrl}
                              alt="Payment preview"
                              className="w-full h-32 object-cover rounded"
                            />
                            <div className="absolute inset-0 bg-gaming-dark/60 flex items-center justify-center rounded opacity-0 hover:opacity-100 transition-opacity">
                              <span className="text-xs text-white font-bold">
                                Click to change
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-4">
                            <Image className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload payment screenshot
                            </p>
                            <p className="text-xs text-muted-foreground/60 mt-1">
                              JPG, PNG, max 5MB
                            </p>
                          </div>
                        )}
                      </button>
                    </div>

                    {submitMutation.isPending && uploadProgress > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Uploading...</span>
                          <span>{Math.round(uploadProgress)}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-2" />
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={submitMutation.isPending}
                      className="w-full bg-gaming-green text-gaming-dark hover:bg-gaming-green/90 font-bold uppercase tracking-wider"
                    >
                      {submitMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Submit Payment Proof
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Status checker */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-gaming-dark-2 border border-border shadow-card-dark">
              <CardHeader className="pb-4">
                <CardTitle className="font-display font-black uppercase text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gaming-amber" />
                  Check Payment Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={checkId}
                    onChange={(e) => setCheckId(e.target.value)}
                    placeholder="Enter Registration ID"
                    className="bg-gaming-dark-3 border-border focus:border-gaming-amber font-mono-code text-sm"
                  />
                  <Button
                    onClick={() => refetchStatus()}
                    variant="outline"
                    size="icon"
                    className="border-gaming-amber/30 text-gaming-amber hover:bg-gaming-amber/10 flex-shrink-0"
                    disabled={isLoadingStatus || !checkId}
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${isLoadingStatus ? "animate-spin" : ""}`}
                    />
                  </Button>
                </div>

                {isLoadingStatus ? (
                  <div className="text-center py-8">
                    <Loader2 className="w-6 h-6 text-gaming-amber animate-spin mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Checking status...
                    </p>
                  </div>
                ) : proofStatus ? (
                  <div className="space-y-4">
                    <div className="bg-gaming-dark-3 rounded-lg p-4 border border-border">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          Payment Status
                        </span>
                        {getStatusBadge(proofStatus.status)}
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Submitted
                          </span>
                          <span className="text-foreground font-mono-code text-xs">
                            {new Date(
                              Number(proofStatus.timestamp) / 1_000_000,
                            ).toLocaleString()}
                          </span>
                        </div>
                        {proofStatus.note && (
                          <div className="mt-2 pt-2 border-t border-border">
                            <span className="text-xs text-muted-foreground">
                              Admin Note:
                            </span>
                            <p className="text-sm text-foreground mt-1">
                              {proofStatus.note}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {proofStatus.status === "pending" && (
                      <div className="flex items-start gap-2 p-3 rounded bg-gaming-amber/10 border border-gaming-amber/20">
                        <Clock className="w-4 h-4 text-gaming-amber flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gaming-amber">
                          Your payment is being reviewed. Verification usually
                          takes up to 24 hours.
                        </p>
                      </div>
                    )}

                    {proofStatus.status === "approved" && (
                      <div className="flex items-start gap-2 p-3 rounded bg-gaming-green/10 border border-gaming-green/20">
                        <CheckCircle2 className="w-4 h-4 text-gaming-green flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gaming-green">
                          Payment approved! Your 7-day membership is now active.
                        </p>
                      </div>
                    )}

                    {proofStatus.status === "rejected" && (
                      <div className="flex items-start gap-2 p-3 rounded bg-destructive/10 border border-destructive/20">
                        <XCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-destructive">
                          Payment was rejected. Please check the admin note and
                          resubmit.
                        </p>
                      </div>
                    )}
                  </div>
                ) : checkId ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CreditCard className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">
                      No payment proof found for this ID.
                    </p>
                    <p className="text-xs mt-1 opacity-60">
                      Submit your payment proof using the form on the left.
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">
                      Enter your Registration ID to check status
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

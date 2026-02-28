import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ExternalBlob } from "../backend";
import type {
  CommunityInfo,
  Member,
  PaymentProof,
  Registration,
  ScheduleEntry,
  StreamInfo,
  TournamentMode,
} from "../backend.d";
import { useActor } from "./useActor";

// ─── Schedule ───────────────────────────────────────────────

export function useSchedule() {
  const { actor, isFetching } = useActor();
  return useQuery<ScheduleEntry[]>({
    queryKey: ["schedule"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getScheduleSorted();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Stream Info ─────────────────────────────────────────────

export function useStreamInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<StreamInfo | null>({
    queryKey: ["streamInfo"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getStreamInfoValue();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Community Info ──────────────────────────────────────────

export function useCommunityInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<CommunityInfo | null>({
    queryKey: ["communityInfo"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCommunityInfoValue();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Admin check ─────────────────────────────────────────────

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── All Registrations (Admin) ───────────────────────────────

export function useAllRegistrations() {
  const { actor, isFetching } = useActor();
  return useQuery<Registration[]>({
    queryKey: ["allRegistrations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRegistrationsSorted();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── All Payment Proofs (Admin) ──────────────────────────────

export function useAllPaymentProofs() {
  const { actor, isFetching } = useActor();
  return useQuery<PaymentProof[]>({
    queryKey: ["allPaymentProofs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPaymentProofsSorted();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── All Members (Admin) ─────────────────────────────────────

export function useAllMembers() {
  const { actor, isFetching } = useActor();
  return useQuery<Member[]>({
    queryKey: ["allMembers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMembersSorted();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Payment Proof Status ────────────────────────────────────

export function usePaymentProofStatus(registrationId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<PaymentProof | null>({
    queryKey: ["paymentProof", registrationId],
    queryFn: async () => {
      if (!actor || !registrationId) return null;
      return actor.getMyPaymentProofStatus(registrationId);
    },
    enabled: !!actor && !isFetching && !!registrationId,
  });
}

// ─── Membership Status ───────────────────────────────────────

export function useMembershipStatus(registrationId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<{ member?: Member; paymentProof?: PaymentProof }>({
    queryKey: ["membershipStatus", registrationId],
    queryFn: async () => {
      if (!actor || !registrationId) return {};
      return actor.getMyMembershipStatusWithProof(registrationId);
    },
    enabled: !!actor && !isFetching && !!registrationId,
  });
}

export function useMembershipActive(registrationId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["membershipActive", registrationId],
    queryFn: async () => {
      if (!actor || !registrationId) return false;
      return actor.isMembershipActive(registrationId);
    },
    enabled: !!actor && !isFetching && !!registrationId,
  });
}

// ─── Mutations ───────────────────────────────────────────────

export function useRegister() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      inGameId,
      playerName,
      teamName,
      contactNumber,
      mode,
    }: {
      inGameId: string;
      playerName: string;
      teamName: string;
      contactNumber: string;
      mode: TournamentMode;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.register(
        inGameId,
        playerName,
        teamName,
        contactNumber,
        mode,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allRegistrations"] });
    },
  });
}

export function useSubmitPaymentProof() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      registrationId,
      blob,
    }: {
      registrationId: string;
      blob: ExternalBlob;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitPaymentProof(registrationId, blob);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["paymentProof", variables.registrationId],
      });
      queryClient.invalidateQueries({ queryKey: ["allPaymentProofs"] });
    },
  });
}

export function useApprovePaymentProof() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      registrationId,
      note,
    }: {
      registrationId: string;
      note: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approvePaymentProof(registrationId, note);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allPaymentProofs"] });
      queryClient.invalidateQueries({ queryKey: ["allMembers"] });
    },
  });
}

export function useRejectPaymentProof() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      registrationId,
      note,
    }: {
      registrationId: string;
      note: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectPaymentProof(registrationId, note);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allPaymentProofs"] });
    },
  });
}

export function useSetScheduleEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, entry }: { id: string; entry: ScheduleEntry }) => {
      if (!actor) throw new Error("Not connected");
      return actor.setScheduleEntry(id, entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
    },
  });
}

export function useSetStreamInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (info: StreamInfo) => {
      if (!actor) throw new Error("Not connected");
      return actor.setStreamInfo(info);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["streamInfo"] });
    },
  });
}

export function useSetCommunityInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (info: CommunityInfo) => {
      if (!actor) throw new Error("Not connected");
      return actor.setCommunityInfo(info);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["communityInfo"] });
    },
  });
}

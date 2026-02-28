import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ScheduleEntry {
    maxSlots: bigint;
    tournamentMode: TournamentMode;
    mapName: string;
    dayOfWeek: DayOfWeek;
    timeOfDay: string;
    prizePool: bigint;
}
export interface Registration {
    id: string;
    teamName: string;
    tournamentMode: TournamentMode;
    owner: Principal;
    timestamp: bigint;
    playerName: string;
    contactNumber: string;
    inGameId: string;
}
export interface CommunityInfo {
    tournamentDescription: string;
    rulesText: string;
    prizePoolDescription: string;
}
export interface PaymentProof {
    status: Status;
    owner: Principal;
    blob: ExternalBlob;
    note: string;
    timestamp: bigint;
    registrationId: string;
}
export interface Member {
    teamName: string;
    playerName: string;
    expiresTimestamp: bigint;
}
export interface StreamInfo {
    channelName: string;
    description: string;
    isActive: boolean;
    youtubeId: string;
}
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
}
export enum DayOfWeek {
    tuesday = "tuesday",
    wednesday = "wednesday",
    saturday = "saturday",
    thursday = "thursday",
    sunday = "sunday",
    friday = "friday",
    monday = "monday"
}
export enum Status {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum TournamentMode {
    duo = "duo",
    solo = "solo",
    squad = "squad"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    approvePaymentProof(registrationId: string, note: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllMembers(): Promise<Array<Member>>;
    getAllMembersSorted(): Promise<Array<Member>>;
    getAllPaymentProofs(): Promise<Array<PaymentProof>>;
    getAllPaymentProofsSorted(): Promise<Array<PaymentProof>>;
    getAllRegistrations(): Promise<Array<Registration>>;
    getAllRegistrationsSorted(): Promise<Array<Registration>>;
    getAllScheduleEntries(): Promise<Array<ScheduleEntry>>;
    getAllScheduleEntriesSorted(): Promise<Array<ScheduleEntry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCommunityInfoValue(): Promise<CommunityInfo | null>;
    getMyMembershipStatus(registrationId: string): Promise<Member | null>;
    getMyMembershipStatusWithProof(registrationId: string): Promise<{
        member?: Member;
        paymentProof?: PaymentProof;
    }>;
    getMyPaymentProofStatus(registrationId: string): Promise<PaymentProof | null>;
    getMyRegistration(registrationId: string): Promise<Registration | null>;
    getSchedule(): Promise<Array<ScheduleEntry>>;
    getScheduleSorted(): Promise<Array<ScheduleEntry>>;
    getStreamInfoValue(): Promise<StreamInfo | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isMembershipActive(registrationId: string): Promise<boolean>;
    register(inGameId: string, playerName: string, teamName: string, contactNumber: string, mode: TournamentMode): Promise<string>;
    rejectPaymentProof(registrationId: string, note: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setCommunityInfo(info: CommunityInfo): Promise<void>;
    setScheduleEntry(id: string, entry: ScheduleEntry): Promise<void>;
    setStreamInfo(info: StreamInfo): Promise<void>;
    submitPaymentProof(registrationId: string, blob: ExternalBlob): Promise<void>;
}

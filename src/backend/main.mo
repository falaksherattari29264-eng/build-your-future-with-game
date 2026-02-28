import Array "mo:core/Array";
import Blob "mo:core/Blob";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  // Authorization & Blob Storage
  include MixinStorage();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Custom Types
  module Registration {
    public type TournamentMode = {
      #solo;
      #duo;
      #squad;
    };

    public type Registration = {
      id : Text;
      timestamp : Int;
      playerName : Text;
      teamName : Text;
      contactNumber : Text;
      inGameId : Text;
      tournamentMode : TournamentMode;
      owner : Principal;
    };

    public func compareById(first : Registration, second : Registration) : Order.Order {
      Text.compare(first.id, second.id);
    };
  };

  module Member {
    public type Member = {
      playerName : Text;
      teamName : Text;
      expiresTimestamp : Int;
    };

    public func compare(first : Member, second : Member) : Order.Order {
      let nameOrder = Text.compare(first.playerName, second.playerName);
      switch (nameOrder) {
        case (#equal) { Text.compare(first.teamName, second.teamName) };
        case (order) { order };
      };
    };
  };

  module PaymentProof {
    public type Status = {
      #pending;
      #approved;
      #rejected;
    };

    public type PaymentProof = {
      registrationId : Text;
      blob : Storage.ExternalBlob;
      status : Status;
      note : Text;
      timestamp : Int;
      owner : Principal;
    };

    public func compareById(first : PaymentProof, second : PaymentProof) : Order.Order {
      Text.compare(first.registrationId, second.registrationId);
    };
  };

  module ScheduleEntry {
    public type DayOfWeek = {
      #monday;
      #tuesday;
      #wednesday;
      #thursday;
      #friday;
      #saturday;
      #sunday;
    };

    public type ScheduleEntry = {
      dayOfWeek : DayOfWeek;
      timeOfDay : Text;
      tournamentMode : Registration.TournamentMode;
      mapName : Text;
      prizePool : Nat;
      maxSlots : Nat;
    };

    public func compareByDay(first : ScheduleEntry, second : ScheduleEntry) : Order.Order {
      Text.compare(first.timeOfDay, second.timeOfDay);
    };
  };

  module StreamInfo {
    public type StreamInfo = {
      youtubeId : Text;
      channelName : Text;
      isActive : Bool;
      description : Text;
    };

    public func compare(first : StreamInfo, second : StreamInfo) : Order.Order {
      let channelOrder = Text.compare(first.channelName, second.channelName);
      switch (channelOrder) {
        case (#equal) { Text.compare(first.description, second.description) };
        case (order) { order };
      };
    };
  };

  module CommunityInfo {
    public type CommunityInfo = {
      rulesText : Text;
      tournamentDescription : Text;
      prizePoolDescription : Text;
    };

    public func compareByDescription(first : CommunityInfo, second : CommunityInfo) : Order.Order {
      Text.compare(first.prizePoolDescription, second.prizePoolDescription);
    };
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
  };

  // State
  let registrations = Map.empty<Text, Registration.Registration>();
  let members = Map.empty<Text, Member.Member>();
  let paymentProofs = Map.empty<Text, PaymentProof.PaymentProof>();
  let schedule = Map.empty<Text, ScheduleEntry.ScheduleEntry>();
  let stream = Map.empty<Text, StreamInfo.StreamInfo>();
  let community = Map.empty<Text, CommunityInfo.CommunityInfo>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var lastRegistrationId = 0;

  // User Profile Management (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // 1. Tournament Registration
  public shared ({ caller }) func register(
    inGameId : Text,
    playerName : Text,
    teamName : Text,
    contactNumber : Text,
    mode : Registration.TournamentMode,
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can register");
    };
    if (inGameId == "") { Runtime.trap("InGameId cannot be empty") };
    if (teamName == "") { Runtime.trap("TeamName cannot be empty") };
    let id = lastRegistrationId + 1;
    lastRegistrationId += 1;

    let registration : Registration.Registration = {
      id = id.toText();
      timestamp = Time.now();
      playerName;
      teamName;
      contactNumber;
      inGameId;
      tournamentMode = mode;
      owner = caller;
    };

    registrations.add(id.toText(), registration);
    id.toText();
  };

  public query ({ caller }) func getMyRegistration(registrationId : Text) : async ?Registration.Registration {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view registrations");
    };
    switch (registrations.get(registrationId)) {
      case (?registration) {
        if (registration.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own registration");
        };
        ?registration;
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAllRegistrations() : async [Registration.Registration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all registrations");
    };
    registrations.values().toArray();
  };

  public query ({ caller }) func getAllRegistrationsSorted() : async [Registration.Registration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all registrations");
    };
    registrations.values().toArray().sort(Registration.compareById);
  };

  // 2. Payment Proof System
  public shared ({ caller }) func submitPaymentProof(registrationId : Text, blob : Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit payment proofs");
    };
    let registeredUser = registrations.get(registrationId);
    switch (registeredUser) {
      case (?registration) {
        if (registration.owner != caller) {
          Runtime.trap("Unauthorized: Can only submit payment proof for your own registration");
        };
        let paymentProof : PaymentProof.PaymentProof = {
          registrationId;
          blob;
          status = #pending;
          note = "";
          timestamp = Time.now();
          owner = caller;
        };
        paymentProofs.add(registrationId, paymentProof);
      };
      case (null) { Runtime.trap("No valid registration found, please register first") };
    };
  };

  public query ({ caller }) func getMyPaymentProofStatus(registrationId : Text) : async ?PaymentProof.PaymentProof {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view payment proofs");
    };
    switch (paymentProofs.get(registrationId)) {
      case (?proof) {
        if (proof.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own payment proof");
        };
        ?proof;
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAllPaymentProofs() : async [PaymentProof.PaymentProof] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all payment proofs");
    };
    paymentProofs.values().toArray();
  };

  public query ({ caller }) func getAllPaymentProofsSorted() : async [PaymentProof.PaymentProof] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all payment proofs");
    };
    paymentProofs.values().toArray().sort(PaymentProof.compareById);
  };

  public shared ({ caller }) func approvePaymentProof(registrationId : Text, note : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can approve payment proofs");
    };
    switch (paymentProofs.get(registrationId)) {
      case (?paymentProof) {
        let updatedProof = {
          registrationId = paymentProof.registrationId;
          blob = paymentProof.blob;
          status = #approved;
          note;
          timestamp = Time.now();
          owner = paymentProof.owner;
        };
        paymentProofs.add(registrationId, updatedProof);

        // Create member with 7-day expiry
        switch (registrations.get(registrationId)) {
          case (?registration) {
            let member : Member.Member = {
              playerName = registration.playerName;
              teamName = registration.teamName;
              expiresTimestamp = Time.now() + 604800000000000; // +7 days in nanoseconds
            };
            members.add(registrationId, member);
          };
          case (null) { Runtime.trap("Registration not found for this payment") };
        };
      };
      case (null) { Runtime.trap("Payment proof not found") };
    };
  };

  public shared ({ caller }) func rejectPaymentProof(registrationId : Text, note : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reject payment proofs");
    };
    switch (paymentProofs.get(registrationId)) {
      case (?paymentProof) {
        let updatedProof = {
          registrationId = paymentProof.registrationId;
          blob = paymentProof.blob;
          status = #rejected;
          note;
          timestamp = Time.now();
          owner = paymentProof.owner;
        };
        paymentProofs.add(registrationId, updatedProof);
      };
      case (null) { Runtime.trap("Payment proof not found") };
    };
  };

  // 3. Member Access System
  public query ({ caller }) func isMembershipActive(registrationId : Text) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check membership status");
    };
    switch (registrations.get(registrationId)) {
      case (?registration) {
        if (registration.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only check your own membership status");
        };
        switch (members.get(registrationId)) {
          case (?member) { Time.now() < member.expiresTimestamp };
          case (null) { false };
        };
      };
      case (null) { false };
    };
  };

  public query ({ caller }) func getMyMembershipStatus(registrationId : Text) : async ?Member.Member {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view membership status");
    };
    switch (registrations.get(registrationId)) {
      case (?registration) {
        if (registration.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own membership status");
        };
        members.get(registrationId);
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAllMembers() : async [Member.Member] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all members");
    };
    members.values().toArray();
  };

  public query ({ caller }) func getAllMembersSorted() : async [Member.Member] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all members");
    };
    members.values().toArray().sort();
  };

  // 4. Weekly Tournament Schedule
  public shared ({ caller }) func setScheduleEntry(id : Text, entry : ScheduleEntry.ScheduleEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update schedule");
    };
    schedule.add(id, entry);
  };

  public query ({ caller }) func getSchedule() : async [ScheduleEntry.ScheduleEntry] {
    // Public access - no authorization check needed
    schedule.values().toArray();
  };

  public query ({ caller }) func getScheduleSorted() : async [ScheduleEntry.ScheduleEntry] {
    // Public access - no authorization check needed
    schedule.values().toArray().sort(ScheduleEntry.compareByDay);
  };

  // 5. YouTube Live Stream
  public shared ({ caller }) func setStreamInfo(info : StreamInfo.StreamInfo) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update stream info");
    };
    stream.add("0", info);
  };

  public query ({ caller }) func getStreamInfoValue() : async ?StreamInfo.StreamInfo {
    // Public access - no authorization check needed
    stream.get("0");
  };

  // 6. Community/Tournament Info
  public shared ({ caller }) func setCommunityInfo(info : CommunityInfo.CommunityInfo) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update community info");
    };
    community.add("community", info);
  };

  public query ({ caller }) func getCommunityInfoValue() : async ?CommunityInfo.CommunityInfo {
    // Public access - no authorization check needed
    community.get("community");
  };

  // 8. Public Queries
  public query ({ caller }) func getAllScheduleEntries() : async [ScheduleEntry.ScheduleEntry] {
    // Public access - no authorization check needed
    let entries = List.empty<ScheduleEntry.ScheduleEntry>();
    let values = schedule.values();
    for (entry in values) {
      entries.add(entry);
    };
    entries.toArray();
  };

  public query ({ caller }) func getAllScheduleEntriesSorted() : async [ScheduleEntry.ScheduleEntry] {
    // Public access - no authorization check needed
    let entries = List.empty<ScheduleEntry.ScheduleEntry>();
    let values = schedule.values();
    for (entry in values) {
      entries.add(entry);
    };
    entries.toArray().sort(ScheduleEntry.compareByDay);
  };

  public query ({ caller }) func getMyMembershipStatusWithProof(registrationId : Text) : async {
    member : ?Member.Member;
    paymentProof : ?PaymentProof.PaymentProof;
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view membership status");
    };
    switch (registrations.get(registrationId)) {
      case (?registration) {
        if (registration.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own membership status");
        };
        {
          member = members.get(registrationId);
          paymentProof = paymentProofs.get(registrationId);
        };
      };
      case (null) {
        {
          member = null;
          paymentProof = null;
        };
      };
    };
  };
};

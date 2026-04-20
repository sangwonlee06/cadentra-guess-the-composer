export interface CreateGuestSessionRequest {
  displayName: string;
}

export interface GuestSessionView {
  guestSessionId: string;
  displayName: string;
  createdAt: string;
}

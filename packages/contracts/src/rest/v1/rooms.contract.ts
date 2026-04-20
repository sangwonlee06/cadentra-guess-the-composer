export type RoomStatusView = 'lobby' | 'in_game' | 'finished';

export interface CreateRoomRequest {
  requesterId: string;
  displayName: string;
  allowGuests?: boolean;
  maxPlayers?: number;
}

export interface JoinRoomRequest {
  participantId: string;
  displayName?: string;
}

export interface RoomSummaryView {
  roomCode: string;
  status: RoomStatusView;
  participantCount: number;
  maxPlayers: number;
}

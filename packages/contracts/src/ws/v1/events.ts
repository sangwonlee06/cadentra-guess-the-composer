export const WS_V1_NAMESPACES = {
  rooms: '/v1/rooms',
  game: '/v1/game'
} as const;

export const RoomEvents = {
  joinRequest: 'room.join.request.v1',
  presenceUpdated: 'room.presence.updated.v1',
  hostStateUpdated: 'room.host.state.updated.v1',
  error: 'room.error.v1'
} as const;

export const GameEvents = {
  hostStartRequest: 'game.host.start.request.v1',
  roundStarted: 'game.round.started.v1',
  answerSubmitRequest: 'game.answer.submit.request.v1',
  answerAccepted: 'game.answer.accepted.v1',
  roundEnded: 'game.round.ended.v1',
  leaderboardUpdated: 'game.leaderboard.updated.v1',
  gameFinished: 'game.finished.v1',
  error: 'game.error.v1'
} as const;

export interface SocketErrorPayload {
  code: 'NOT_IMPLEMENTED' | 'VALIDATION_ERROR' | 'UNAUTHORIZED' | 'CONFLICT';
  message: string;
}

export interface JoinRoomSocketPayload {
  roomCode: string;
  participantId: string;
}

export interface StartGameSocketPayload {
  roomCode: string;
  requestedByParticipantId: string;
}

export interface SubmitAnswerSocketPayload {
  roomCode: string;
  gameId: string;
  roundId: string;
  participantId: string;
  guess: string;
  submittedAt: string;
}

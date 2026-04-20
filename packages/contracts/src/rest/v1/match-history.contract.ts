export interface MatchSummaryView {
  gameId: string;
  roomCode: string;
  startedAt: string;
  completedAt: string | null;
  totalRounds: number;
  winnerDisplayName: string | null;
}

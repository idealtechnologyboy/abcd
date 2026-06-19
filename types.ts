export interface LeaderboardEntry {
  msCode: string;
  name: string;
  totalScore: number;
}

export interface Stats {
  totalParticipants: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  totalPointsDist: number;
}

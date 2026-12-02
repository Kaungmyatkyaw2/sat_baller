export type MatchStatus = "Final" | "Upcoming" | "Live";

export type Player = {
  id: string;
  name: string;
  position: string;
  number: number;
  appearances: number;
  goals: number;
  minutes: number;
  active: boolean;
};

export type LineupPlayer = Player & {
  matchGoals: number;
  goalMinutes: number[];
  matchMinutes: number;
};

export type Match = {
  id: string;
  date: string;
  shortDate: string;
  kickoff: string;
  venue: string;
  home: string;
  away: string;
  homeCode: string;
  awayCode: string;
  homeScore: number | null;
  awayScore: number | null;
  playersPerSide: number;
  durationMinutes: number;
  status: MatchStatus;
  scorers: string;
  sideOne: LineupPlayer[];
  sideTwo: LineupPlayer[];
};

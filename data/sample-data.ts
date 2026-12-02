import type { Match, Player } from "@/types/football";

export const players: Player[] = [
  { id: "p1", name: "Bence Tóth", position: "Forward", number: 9, appearances: 12, goals: 14, minutes: 978, active: true },
  { id: "p2", name: "Máté Kovács", position: "Midfielder", number: 8, appearances: 13, goals: 8, minutes: 1104, active: true },
  { id: "p3", name: "Daniel Okoro", position: "Forward", number: 11, appearances: 11, goals: 7, minutes: 824, active: true },
  { id: "p4", name: "Jamie Walsh", position: "Defender", number: 4, appearances: 13, goals: 3, minutes: 1152, active: true },
  { id: "p5", name: "Ádám Nagy", position: "Midfielder", number: 6, appearances: 12, goals: 2, minutes: 1008, active: true },
  { id: "p6", name: "Leon Grant", position: "Goalkeeper", number: 1, appearances: 12, goals: 0, minutes: 1080, active: true },
  { id: "p7", name: "Samir Khan", position: "Defender", number: 3, appearances: 10, goals: 1, minutes: 765, active: true },
  { id: "p8", name: "Louis Hart", position: "Midfielder", number: 10, appearances: 9, goals: 5, minutes: 632, active: true },
  { id: "p9", name: "Ben Clarke", position: "Defender", number: 5, appearances: 8, goals: 0, minutes: 584, active: false },
  { id: "p10", name: "Kofi Mensah", position: "Forward", number: 17, appearances: 6, goals: 3, minutes: 341, active: false },
];

const lineup = (ids: string[], goals: Record<string, number[]> = {}) =>
  ids.map((id, index) => {
    const player = players.find((item) => item.id === id)!;
    const goalMinutes = goals[id] ?? [];
    return { ...player, matchGoals: goalMinutes.length, goalMinutes, matchMinutes: index > 4 ? 72 : 90 };
  });

export const matches: Match[] = [
  {
    id: "m1", date: "Saturday, 29 November 2026", shortDate: "29 NOV", kickoff: "10:30", venue: "Pécs · PMFC Training Pitch",
    home: "Bean Vests", away: "No Vests", homeCode: "BV", awayCode: "NV", homeScore: 4, awayScore: 2, playersPerSide: 7, durationMinutes: 60, status: "Final",
    scorers: "Tóth 12′, 64′ · Kovács 39′ · Okoro 81′",
    sideOne: lineup(["p6", "p4", "p7", "p5", "p2", "p1"], { p1: [12, 64], p2: [39], p3: [81] }),
    sideTwo: lineup(["p9", "p8", "p10", "p3"], { p8: [54], p10: [77] }),
  },
  {
    id: "m2", date: "Saturday, 22 November 2026", shortDate: "22 NOV", kickoff: "11:00", venue: "Pécs · Tüskésréti Pitch",
    home: "Bean Vests", away: "No Vests", homeCode: "BV", awayCode: "NV", homeScore: 3, awayScore: 3, playersPerSide: 8, durationMinutes: 70, status: "Final",
    scorers: "Okoro 21′ · Reed 48′ · Hart 86′", sideOne: lineup(["p6", "p4", "p9", "p5", "p2"]), sideTwo: lineup(["p7", "p8", "p3", "p1"], { p3: [21], p1: [48], p8: [86] }),
  },
  {
    id: "m3", date: "Saturday, 15 November 2026", shortDate: "15 NOV", kickoff: "09:30", venue: "Pécs · PMFC Training Pitch",
    home: "Bean Vests", away: "No Vests", homeCode: "BV", awayCode: "NV", homeScore: 2, awayScore: 2, playersPerSide: 7, durationMinutes: 60, status: "Final",
    scorers: "Bennett 33′ · Reed 69′", sideOne: lineup(["p6", "p4", "p7", "p2", "p1"], { p2: [33], p1: [69] }), sideTwo: lineup(["p9", "p5", "p8", "p10"]),
  },
  {
    id: "m4", date: "Saturday, 6 December 2026", shortDate: "06 DEC", kickoff: "10:30", venue: "Pécs · PMFC Training Pitch",
    home: "Bean Vests", away: "No Vests", homeCode: "BV", awayCode: "NV", homeScore: null, awayScore: null, playersPerSide: 8, durationMinutes: 70, status: "Upcoming",
    scorers: "Squad selection closes Friday at 18:00", sideOne: lineup(["p6", "p4", "p7", "p5", "p2", "p1"]), sideTwo: lineup(["p9", "p8", "p10", "p3"]),
  },
  {
    id: "m5", date: "Saturday, 13 December 2026", shortDate: "13 DEC", kickoff: "11:00", venue: "Springfield Park · Main Pitch",
    home: "Bean Vests", away: "No Vests", homeCode: "BV", awayCode: "NV", homeScore: null, awayScore: null, playersPerSide: 7, durationMinutes: 60, status: "Upcoming",
    scorers: "Lineup not yet selected", sideOne: [], sideTwo: [],
  },
];

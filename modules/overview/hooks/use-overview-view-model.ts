"use client";
import { api } from "@/trpc/react";
export function useOverviewViewModel() {
  const matches = api.matches.list.useQuery({ page: 1, pageSize: 3 });
  const players = api.players.list.useQuery({ page: 1, pageSize: 50, status: "ACTIVE" });
  const matchItems = matches.data?.items ?? [];
  const playerItems = players.data?.items ?? [];
  const completed = matchItems.filter((match) => match.status === "FINAL");
  const topScorer = [...playerItems].sort((a, b) => b.goals - a.goals)[0];
  const minutesLeader = [...playerItems].sort((a, b) => b.minutes - a.minutes)[0];
  const totalGoals = completed.reduce((sum, match) => sum + (match.sideOneScore ?? 0) + (match.sideTwoScore ?? 0), 0);
  return { matches: matchItems, nextMatch: matchItems.find((match) => match.status === "UPCOMING") ?? matchItems[0], isLoading: matches.isLoading || players.isLoading, stats: [{ label: "Matches played", value: String(completed.length), note: "Recorded finals" }, { label: "Total goals", value: String(totalGoals), note: "Across final matches" }, { label: "Top scorer", value: String(topScorer?.goals ?? 0), name: topScorer?.name, note: `${topScorer?.appearances ?? 0} appearances` }, { label: "Most minutes", value: String(minutesLeader?.minutes ?? 0), name: minutesLeader?.name, note: "Season total" }] };
}

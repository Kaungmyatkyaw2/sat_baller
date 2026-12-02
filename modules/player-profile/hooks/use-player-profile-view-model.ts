"use client";
import { api } from "@/trpc/react";
export function usePlayerProfileViewModel(mode: "public" | "private", playerId?: string) {
  const publicQuery = api.players.byId.useQuery({ id: playerId ?? "" }, { enabled: mode === "public" && Boolean(playerId) });
  const privateQuery = api.players.me.useQuery(undefined, { enabled: mode === "private" });
  const player = mode === "private" ? privateQuery.data : publicQuery.data;
  const participations = player?.participations ?? [];
  return { player, loading: mode === "private" ? privateQuery.isLoading : publicQuery.isLoading, participations, maxGoals: Math.max(1, ...participations.map((item) => item.goalsScored)) };
}

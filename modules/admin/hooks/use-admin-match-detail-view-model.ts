"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
type Side = "OUT" | "BEAN_VEST" | "NO_VEST";
type Draft = { side: Side; goals: string; minutes: string };
export function useAdminMatchDetailViewModel(matchId: string) {
  const utils = api.useUtils();
  const [page, setPage] = useState(1);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const matchQuery = api.matches.byId.useQuery({ id: matchId });
  const playersQuery = api.players.list.useQuery({ page, pageSize: 10, status: "ACTIVE" });
  const refresh = async () => { await Promise.all([utils.matches.byId.invalidate({ id: matchId }), utils.matches.list.invalidate()]); };
  const saveMutation = api.matches.setParticipation.useMutation({ onSuccess: refresh });
  const removeMutation = api.matches.removeParticipation.useMutation({ onSuccess: refresh });
  const match = matchQuery.data;
  const players = playersQuery.data?.items ?? [];

  const getDraft = (playerId: string): Draft => {
    if (drafts[playerId]) return drafts[playerId];
    const existing = match?.participations.find((item) => item.playerId === playerId);
    return { side: existing?.side ?? "OUT", goals: String(existing?.goalsScored ?? 0), minutes: String(existing?.minutesPlayed ?? 0) };
  };
  const updateDraft = (playerId: string, patch: Partial<Draft>) => setDrafts((current) => ({ ...current, [playerId]: { ...getDraft(playerId), ...patch } }));
  function save(playerId: string) {
    const draft = getDraft(playerId);
    if (draft.side === "OUT") { if (match?.participations.some((item) => item.playerId === playerId)) removeMutation.mutate({ matchId, playerId }); return; }
    saveMutation.mutate({ matchId, playerId, side: draft.side, goalsScored: Math.max(0, Number(draft.goals) || 0), minutesPlayed: Math.min(match?.durationMinutes ?? 120, Math.max(0, Number(draft.minutes) || 0)) });
  }
  return { match, players, drafts: Object.fromEntries(players.map((player) => [player.id, getDraft(player.id)])), updateDraft, save, page, setPage, pageCount: playersQuery.data?.pageCount ?? 1, totalPlayers: playersQuery.data?.total ?? 0, isLoading: matchQuery.isLoading || playersQuery.isLoading, isSaving: saveMutation.isPending || removeMutation.isPending, error: saveMutation.error?.message ?? removeMutation.error?.message };
}

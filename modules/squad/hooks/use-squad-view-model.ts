"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
export type SquadSort = "goals" | "appearances" | "minutes";
export function useSquadViewModel() {
  const [sort, setSortValue] = useState<SquadSort>("goals");
  const [page, setPage] = useState(1);
  const query = api.players.list.useQuery({ page, pageSize: 10, status: "ACTIVE", sort });
  const setSort = (value: SquadSort) => { setSortValue(value); setPage(1); };
  return { sort, setSort, players: query.data?.items ?? [], totals: { players: query.data?.total ?? 0, appearances: query.data?.totals.appearances ?? 0, goals: query.data?.totals.goals ?? 0, minutes: query.data?.totals.minutes ?? 0 }, page, setPage, pageCount: query.data?.pageCount ?? 1, isLoading: query.isLoading };
}

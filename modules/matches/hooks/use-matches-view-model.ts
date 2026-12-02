"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
export type MatchFilter = "All" | "Completed" | "Upcoming";
export function useMatchesViewModel() {
  const [filter, setFilterValue] = useState<MatchFilter>("All");
  const [page, setPage] = useState(1);
  const [selectedMatchId, setSelectedMatchId] = useState<string>();
  const status = filter === "Completed" ? "FINAL" as const : filter === "Upcoming" ? "UPCOMING" as const : undefined;
  const list = api.matches.list.useQuery({ page, pageSize: 6, status });
  const selectedId = selectedMatchId ?? list.data?.items[0]?.id;
  const detail = api.matches.byId.useQuery({ id: selectedId ?? "" }, { enabled: Boolean(selectedId) });
  function setFilter(next: MatchFilter) { setFilterValue(next); setPage(1); setSelectedMatchId(undefined); }
  return { filters: ["All", "Completed", "Upcoming"] as MatchFilter[], filter, setFilter, matches: list.data?.items ?? [], selectedId, setSelectedMatchId, detail: detail.data, page, setPage, pageCount: list.data?.pageCount ?? 1, isLoading: list.isLoading, isDetailLoading: detail.isLoading };
}

"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
export type PlayerFilter = "All" | "Active" | "Inactive";
export function usePlayersViewModel() {
  const [filter, setFilter] = useState<PlayerFilter>("All");
  const [page, setPage] = useState(1);
  const query = api.players.list.useQuery({ page, pageSize: 9, status: filter.toUpperCase() as "ALL" | "ACTIVE" | "INACTIVE" });
  function changeFilter(next: PlayerFilter) { setFilter(next); setPage(1); }
  return { filter, setFilter: changeFilter, filteredPlayers: query.data?.items ?? [], filters: ["All", "Active", "Inactive"] as PlayerFilter[], activeCount: filter === "Active" ? query.data?.total ?? 0 : 0, inactiveCount: filter === "Inactive" ? query.data?.total ?? 0 : 0, page, setPage, pageCount: query.data?.pageCount ?? 1, isLoading: query.isLoading };
}

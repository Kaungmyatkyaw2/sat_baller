"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
export function useAdminPlayersViewModel() {
  const [page, setPage] = useState(1);
  const [status, setStatusValue] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ALL");
  const query = api.players.list.useQuery({ page, pageSize: 10, status });
  const setStatus = (value: typeof status) => { setStatusValue(value); setPage(1); };
  return { page, setPage, status, setStatus, players: query.data?.items ?? [], total: query.data?.total ?? 0, pageCount: query.data?.pageCount ?? 1, isLoading: query.isLoading };
}

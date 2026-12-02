"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
export function useAdminMatchesViewModel() {
  const [page, setPage] = useState(1);
  const query = api.matches.list.useQuery({ page, pageSize: 10 });
  return { page, setPage, pageCount: query.data?.pageCount ?? 1, total: query.data?.total ?? 0, matches: query.data?.items ?? [], isLoading: query.isLoading };
}

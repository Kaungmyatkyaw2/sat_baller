"use client";

import { useMemo, useState } from "react";
import { players } from "@/data/sample-data";

export type SquadSort = "goals" | "appearances" | "minutes";

export function useSquadViewModel() {
  const [sort, setSort] = useState<SquadSort>("goals");
  const [page, setPage] = useState(1);
  const sortedPlayers = useMemo(() => [...players].sort((a, b) => b[sort] - a[sort]), [sort]);
  const totals = {
    players: players.length,
    appearances: players.reduce((sum, player) => sum + player.appearances, 0),
    goals: players.reduce((sum, player) => sum + player.goals, 0),
    minutes: players.reduce((sum, player) => sum + player.minutes, 0),
  };
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(sortedPlayers.length / pageSize));
  return { sort, setSort, sortedPlayers: sortedPlayers.slice((page - 1) * pageSize, page * pageSize), totals, page, setPage, pageCount };
}

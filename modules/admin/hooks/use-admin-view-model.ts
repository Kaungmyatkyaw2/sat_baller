"use client";

import { useMemo, useState } from "react";
import { matches as seededMatches, players as seededPlayers } from "@/data/sample-data";
import type { Match, Player } from "@/types/football";

export type AdminSection = "players" | "matches";
export type Drawer = "player" | "match" | null;
export type Assignment = { side: 0 | 1 | 2; goals: number; minutes: number };

export function useAdminViewModel() {
  const [section, setSection] = useState<AdminSection>("matches");
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [players, setPlayers] = useState<Player[]>(seededPlayers);
  const [matches, setMatches] = useState<Match[]>(seededMatches);
  const [selectedMatchId, setSelectedMatchId] = useState(seededMatches[3].id);
  const [assignments, setAssignments] = useState<Record<string, Assignment>>(() => Object.fromEntries(seededPlayers.map((player, index) => [player.id, { side: index < 5 ? 1 : index < 10 ? 2 : 0, goals: 0, minutes: index < 10 ? 60 : 0 }])));
  const [saved, setSaved] = useState(false);

  const selectedMatch = matches.find((match) => match.id === selectedMatchId) ?? matches[0];
  const totals = useMemo(() => Object.values(assignments).reduce((result, assignment) => ({ sideOne: result.sideOne + (assignment.side === 1 ? assignment.goals : 0), sideTwo: result.sideTwo + (assignment.side === 2 ? assignment.goals : 0), sideOnePlayers: result.sideOnePlayers + (assignment.side === 1 ? 1 : 0), sideTwoPlayers: result.sideTwoPlayers + (assignment.side === 2 ? 1 : 0) }), { sideOne: 0, sideTwo: 0, sideOnePlayers: 0, sideTwoPlayers: 0 }), [assignments]);

  function updateAssignment(playerId: string, patch: Partial<Assignment>) {
    setSaved(false);
    setAssignments((current) => ({ ...current, [playerId]: { ...current[playerId], ...patch } }));
  }

  function updateMatch(patch: Partial<Match>) {
    setSaved(false);
    setMatches((current) => current.map((match) => match.id === selectedMatchId ? { ...match, ...patch } : match));
  }

  function saveMatch() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  function createPlayer(form: FormData) {
    const name = String(form.get("name") ?? "").trim();
    if (!name) return;
    const next: Player = { id: `p-${Date.now()}`, name, position: String(form.get("position") ?? "Midfielder"), number: Number(form.get("number") ?? 0), appearances: 0, goals: 0, minutes: 0, active: true };
    setPlayers((current) => [...current, next]);
    setAssignments((current) => ({ ...current, [next.id]: { side: 0, goals: 0, minutes: 0 } }));
    setDrawer(null);
  }

  function createMatch(form: FormData) {
    const opponent = String(form.get("opponent") ?? "No Vests").trim() || "No Vests";
    const durationMinutes = Number(form.get("durationMinutes") ?? 60);
    const next: Match = { id: `m-${Date.now()}`, date: String(form.get("date") ?? "New fixture"), shortDate: "TBC", kickoff: String(form.get("kickoff") ?? "10:30"), venue: String(form.get("venue") ?? "TBC"), home: "Bean Vests", away: opponent, homeCode: "BV", awayCode: "NV", homeScore: null, awayScore: null, playersPerSide: Number(form.get("playersPerSide") ?? 7), durationMinutes, status: "Upcoming", scorers: "Lineup not yet selected", sideOne: [], sideTwo: [] };
    setMatches((current) => [...current, next]);
    setSelectedMatchId(next.id);
    setAssignments((current) => Object.fromEntries(Object.entries(current).map(([id, value]) => [id, { ...value, goals: 0, minutes: value.side ? durationMinutes : 0 }])));
    setDrawer(null);
  }

  return { section, setSection, drawer, setDrawer, players, matches, selectedMatchId, setSelectedMatchId, selectedMatch, assignments, updateAssignment, updateMatch, totals, saveMatch, saved, createPlayer, createMatch };
}

"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api } from "@/trpc/react";

const toLocalDateTime = (date: Date) => {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

export function useAdminMatchFormViewModel(matchId?: string) {
  const router = useRouter();
  const [newMatchKickoff] = useState(() => toLocalDateTime(new Date(Date.now() + 7 * 86_400_000)));
  const query = api.matches.byId.useQuery({ id: matchId ?? "" }, { enabled: Boolean(matchId) });
  const create = api.matches.create.useMutation({ onSuccess: (match) => router.push(`/admin/matches/${match.id}`) });
  const update = api.matches.update.useMutation({ onSuccess: (match) => router.push(`/admin/matches/${match.id}`) });
  const match = query.data;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      kickoffAt: new Date(String(form.get("kickoffAt"))),
      venue: String(form.get("venue") ?? "").trim() || undefined,
      status: String(form.get("status")) as "DRAFT" | "UPCOMING" | "LIVE" | "FINAL" | "CANCELLED",
      sideOneLabel: String(form.get("sideOneLabel")),
      sideTwoLabel: String(form.get("sideTwoLabel")),
      playersPerSide: Number(form.get("playersPerSide")),
      durationMinutes: Number(form.get("durationMinutes")),
    };
    if (matchId) update.mutate({ id: matchId, ...values });
    else create.mutate(values);
  }

  return {
    match,
    isLoading: Boolean(matchId) && query.isLoading,
    isPending: create.isPending || update.isPending,
    error: create.error?.message ?? update.error?.message,
    defaults: {
      kickoffAt: match ? toLocalDateTime(new Date(match.kickoffAt)) : newMatchKickoff,
      venue: match?.venue ?? "",
      status: match?.status ?? "UPCOMING",
      sideOneLabel: match?.sideOneLabel ?? "Bean Vests",
      sideTwoLabel: match?.sideTwoLabel ?? "No Vests",
      playersPerSide: match?.playersPerSide ?? 7,
      durationMinutes: match?.durationMinutes ?? 60,
    },
    submit,
  };
}

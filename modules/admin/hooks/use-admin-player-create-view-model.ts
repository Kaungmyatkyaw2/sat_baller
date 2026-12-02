"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api } from "@/trpc/react";
export function useAdminPlayerCreateViewModel() {
  const router = useRouter();
  const [userPage, setUserPage] = useState(1);
  const [search, setSearchValue] = useState("");
  const [selectedUserId, setSelectedUserId] = useState<string>();
  const users = api.players.availableUsers.useQuery({ page: userPage, pageSize: 6, search });
  const create = api.players.create.useMutation({ onSuccess: () => router.push("/admin") });
  const setSearch = (value: string) => { setSearchValue(value); setUserPage(1); };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget);
    const jersey = String(data.get("jerseyNumber") ?? "").trim();
    create.mutate({ name: String(data.get("name")), position: String(data.get("position")) as "GOALKEEPER" | "DEFENDER" | "MIDFIELDER" | "FORWARD", jerseyNumber: jersey ? Number(jersey) : undefined, defaultMinutes: Number(data.get("defaultMinutes")), notes: String(data.get("notes") ?? "").trim() || undefined, userId: selectedUserId });
  }
  return { users: users.data?.items ?? [], userPage, setUserPage, userPageCount: users.data?.pageCount ?? 1, search, setSearch, selectedUserId, setSelectedUserId, isPending: create.isPending, error: create.error?.message, submit };
}

import { z } from "zod";
import { adminProcedure, createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

const pageInput = z.object({ page: z.number().int().positive().default(1), pageSize: z.number().int().min(1).max(50).default(9), status: z.enum(["ALL", "ACTIVE", "INACTIVE"]).default("ALL"), sort: z.enum(["name", "goals", "appearances", "minutes"]).default("name") });

export const playersRouter = createTRPCRouter({
  list: publicProcedure.input(pageInput).query(async ({ ctx, input }) => {
    const where = input.status === "ALL" ? {} : { status: input.status };
    const rows = await ctx.db.player.findMany({ where, include: { participations: { where: { match: { status: "FINAL" } }, select: { goalsScored: true, minutesPlayed: true } } } });
    const players = rows.map(({ participations, ...player }) => {
      const appearances = player.importedAppearances + participations.length;
      const goals = player.importedGoals + participations.reduce((sum, item) => sum + item.goalsScored, 0);
      return { ...player, appearances, goals, goalsPerGame: appearances ? goals / appearances : null, minutes: participations.reduce((sum, item) => sum + item.minutesPlayed, 0) };
    });
    players.sort((a, b) => input.sort === "name" ? a.name.localeCompare(b.name) : b[input.sort] - a[input.sort]);
    const total = players.length;
    const items = players.slice((input.page - 1) * input.pageSize, input.page * input.pageSize);
    return { items, total, totals: { appearances: players.reduce((sum, player) => sum + player.appearances, 0), goals: players.reduce((sum, player) => sum + player.goals, 0), minutes: players.reduce((sum, player) => sum + player.minutes, 0) }, page: input.page, pageSize: input.pageSize, pageCount: Math.max(1, Math.ceil(total / input.pageSize)) };
  }),
  byId: publicProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    const player = await ctx.db.player.findUniqueOrThrow({ where: { id: input.id }, select: { id: true, name: true, position: true, jerseyNumber: true, status: true, joinedAt: true, importedAppearances: true, importedGoals: true, participations: { where: { match: { status: "FINAL" } }, orderBy: { match: { kickoffAt: "desc" } }, select: { id: true, side: true, minutesPlayed: true, goalsScored: true, match: { select: { id: true, kickoffAt: true, sideOneLabel: true, sideTwoLabel: true, sideOneScore: true, sideTwoScore: true, durationMinutes: true } } } } } });
    const appearances = player.importedAppearances + player.participations.length;
    const goals = player.importedGoals + player.participations.reduce((sum, item) => sum + item.goalsScored, 0);
    return { ...player, appearances, goals, goalsPerGame: appearances ? goals / appearances : null, minutes: player.participations.reduce((sum, item) => sum + item.minutesPlayed, 0) };
  }),
  me: protectedProcedure.query(async ({ ctx }) => {
    const player = await ctx.db.player.findUnique({ where: { userId: ctx.session.user.id }, include: { participations: { orderBy: { match: { kickoffAt: "desc" } }, include: { match: true } } } });
    if (!player) return null;
    const appearances = player.importedAppearances + player.participations.filter((item) => item.match.status === "FINAL").length;
    const goals = player.importedGoals + player.participations.reduce((sum, item) => sum + item.goalsScored, 0);
    return { ...player, appearances, goals, goalsPerGame: appearances ? goals / appearances : null, minutes: player.participations.reduce((sum, item) => sum + item.minutesPlayed, 0) };
  }),
  availableUsers: adminProcedure.input(z.object({ page: z.number().int().positive().default(1), pageSize: z.number().int().min(1).max(25).default(6), search: z.string().trim().default("") })).query(async ({ ctx, input }) => {
    const where = { player: { is: null }, ...(input.search ? { OR: [{ name: { contains: input.search, mode: "insensitive" as const } }, { email: { contains: input.search, mode: "insensitive" as const } }] } : {}) };
    const [items, total] = await ctx.db.$transaction([ctx.db.user.findMany({ where, select: { id: true, name: true, email: true }, orderBy: { name: "asc" }, skip: (input.page - 1) * input.pageSize, take: input.pageSize }), ctx.db.user.count({ where })]);
    return { items, total, page: input.page, pageSize: input.pageSize, pageCount: Math.max(1, Math.ceil(total / input.pageSize)) };
  }),
  create: adminProcedure.input(z.object({ name: z.string().trim().min(2), position: z.enum(["GOALKEEPER", "DEFENDER", "MIDFIELDER", "FORWARD"]), jerseyNumber: z.number().int().positive().max(99).optional(), defaultMinutes: z.number().int().min(0).max(120), notes: z.string().trim().optional(), userId: z.string().optional() })).mutation(({ ctx, input }) => ctx.db.player.create({ data: input })),
});

import { z } from "zod";
import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/api/trpc";

const status = z.enum(["DRAFT", "UPCOMING", "LIVE", "FINAL", "CANCELLED"]);
export const matchesRouter = createTRPCRouter({
  list: publicProcedure.input(z.object({ page: z.number().int().positive().default(1), pageSize: z.number().int().min(1).max(50).default(10), status: status.optional() })).query(async ({ ctx, input }) => {
    const where = input.status ? { status: input.status } : {};
    const [items, total] = await ctx.db.$transaction([ctx.db.match.findMany({ where, orderBy: { kickoffAt: "desc" }, skip: (input.page - 1) * input.pageSize, take: input.pageSize }), ctx.db.match.count({ where })]);
    return { items, total, page: input.page, pageSize: input.pageSize, pageCount: Math.max(1, Math.ceil(total / input.pageSize)) };
  }),
  byId: publicProcedure.input(z.object({ id: z.string() })).query(({ ctx, input }) => ctx.db.match.findUniqueOrThrow({ where: { id: input.id }, include: { participations: { include: { player: true, goalEvents: true } } } })),
  create: adminProcedure.input(z.object({ kickoffAt: z.date(), venue: z.string().trim().optional(), status: status.default("UPCOMING"), sideOneLabel: z.string().trim().min(2), sideTwoLabel: z.string().trim().min(2), playersPerSide: z.number().int().min(3).max(11), durationMinutes: z.number().int().min(10).max(120) })).mutation(({ ctx, input }) => ctx.db.match.create({ data: { ...input, createdById: ctx.session.user.id } })),
  update: adminProcedure.input(z.object({ id: z.string(), kickoffAt: z.date().optional(), status: status.optional(), venue: z.string().trim().optional(), sideOneLabel: z.string().trim().min(2).optional(), sideTwoLabel: z.string().trim().min(2).optional(), playersPerSide: z.number().int().min(3).max(11).optional(), durationMinutes: z.number().int().min(10).max(120).optional(), sideOneScore: z.number().int().nonnegative().nullable().optional(), sideTwoScore: z.number().int().nonnegative().nullable().optional() })).mutation(({ ctx, input: { id, ...data } }) => ctx.db.match.update({ where: { id }, data })),
  setParticipation: adminProcedure.input(z.object({ matchId: z.string(), playerId: z.string(), side: z.enum(["BEAN_VEST", "NO_VEST"]), minutesPlayed: z.number().int().nonnegative(), goalsScored: z.number().int().nonnegative() })).mutation(async ({ ctx, input }) => {
    const match = await ctx.db.match.findUniqueOrThrow({ where: { id: input.matchId }, select: { durationMinutes: true } });
    if (input.minutesPlayed > match.durationMinutes) throw new Error("Minutes exceed match duration");
    return ctx.db.$transaction(async (db) => {
      const participation = await db.matchParticipation.upsert({ where: { matchId_playerId: { matchId: input.matchId, playerId: input.playerId } }, update: input, create: input });
      const totals = await db.matchParticipation.groupBy({ by: ["side"], where: { matchId: input.matchId }, _sum: { goalsScored: true } });
      await db.match.update({ where: { id: input.matchId }, data: { sideOneScore: totals.find((item) => item.side === "BEAN_VEST")?._sum.goalsScored ?? 0, sideTwoScore: totals.find((item) => item.side === "NO_VEST")?._sum.goalsScored ?? 0 } });
      return participation;
    });
  }),
  removeParticipation: adminProcedure.input(z.object({ matchId: z.string(), playerId: z.string() })).mutation(async ({ ctx, input }) => {
    await ctx.db.matchParticipation.delete({ where: { matchId_playerId: input } });
    const totals = await ctx.db.matchParticipation.groupBy({ by: ["side"], where: { matchId: input.matchId }, _sum: { goalsScored: true } });
    await ctx.db.match.update({ where: { id: input.matchId }, data: { sideOneScore: totals.find((item) => item.side === "BEAN_VEST")?._sum.goalsScored ?? 0, sideTwoScore: totals.find((item) => item.side === "NO_VEST")?._sum.goalsScored ?? 0 } });
    return { success: true };
  }),
});

import { healthRouter } from "@/server/api/routers/health";
import { authRouter } from "@/server/api/routers/auth";
import { matchesRouter } from "@/server/api/routers/matches";
import { playersRouter } from "@/server/api/routers/players";
import { createTRPCRouter } from "@/server/api/trpc";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  health: healthRouter,
  matches: matchesRouter,
  players: playersRouter,
});

export type AppRouter = typeof appRouter;

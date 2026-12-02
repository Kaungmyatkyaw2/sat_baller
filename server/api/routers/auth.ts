import { TRPCError } from "@trpc/server";
import { hash } from "bcryptjs";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const authRouter = createTRPCRouter({
  register: publicProcedure.input(z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) })).mutation(async ({ ctx, input }) => {
    const email = input.email.toLowerCase();
    if (await ctx.db.user.findUnique({ where: { email } })) throw new TRPCError({ code: "CONFLICT", message: "Email already registered" });
    return ctx.db.user.create({ data: { name: input.name, email, passwordHash: await hash(input.password, 12) }, select: { id: true, email: true } });
  }),
});

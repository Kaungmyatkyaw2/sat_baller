import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { createPostgresConfig } from "@/utils/database-config";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const connectionString = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/pecs_saturday_baller";

export const db = globalForPrisma.prisma ?? new PrismaClient({ adapter: new PrismaPg(createPostgresConfig(connectionString)) });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

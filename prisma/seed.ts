import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import { PlayerPosition, PrismaClient } from "../generated/prisma/client.ts";
import { createPostgresConfig } from "../utils/database-config.ts";

const connectionString = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/pecs_saturday_baller";
const db = new PrismaClient({ adapter: new PrismaPg(createPostgresConfig(connectionString)) });

const players = [
  ["Mirshahin", PlayerPosition.FORWARD, 9],
  ["Andrew", PlayerPosition.MIDFIELDER, 8],
  ["Ralston", PlayerPosition.DEFENDER, 4],
  ["Kaung", PlayerPosition.FORWARD, 11],
  ["Unu", PlayerPosition.MIDFIELDER, 6],
  ["Willian", PlayerPosition.DEFENDER, 3],
  ["Hein", PlayerPosition.GOALKEEPER, 1],
  ["Masrur", PlayerPosition.FORWARD, 10],
  ["Engin", PlayerPosition.MIDFIELDER, 7],
] as const;

async function main() {
  const adminPasswordHash = await hash("root64@Admin", 12);
  await db.user.upsert({
    where: { email: "superadmin@baller.com" },
    update: { name: "Super Admin", passwordHash: adminPasswordHash, role: "ADMIN" },
    create: { name: "Super Admin", email: "superadmin@baller.com", passwordHash: adminPasswordHash, role: "ADMIN" },
  });

  for (const [name, position, jerseyNumber] of players) {
    const slug = name.toLowerCase();
    const user = await db.user.upsert({
      where: { email: `${slug}@baller.com` },
      update: { name, passwordHash: await hash(`${slug}@1234`, 12), role: "PLAYER" },
      create: { name, email: `${slug}@baller.com`, passwordHash: await hash(`${slug}@1234`, 12), role: "PLAYER" },
    });
    await db.player.upsert({
      where: { id: `seed-${slug}` },
      update: { name, position, jerseyNumber, status: "ACTIVE", userId: user.id },
      create: { id: `seed-${slug}`, name, position, jerseyNumber, status: "ACTIVE", userId: user.id },
    });
  }
}

main().finally(() => db.$disconnect());

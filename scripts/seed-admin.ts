// scripts/seed-admin.ts
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL || "").toLowerCase().trim();
  const password = process.env.SEED_ADMIN_PASSWORD || "";
  if (!email || !password) {
    console.error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD before running this script.");
    process.exit(1);
  }
  const passwordHash = await hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { role: "admin", passwordHash },
    create: { email, role: "admin", passwordHash, name: "Admin" },
  });

  console.log("Admin ready:", email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

  // scripts/seed-admin.cjs
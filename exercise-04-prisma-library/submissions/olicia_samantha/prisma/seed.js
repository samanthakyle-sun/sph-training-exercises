require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error("DATABASE_URL is not set");

const adapter = new PrismaBetterSqlite3({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const alice = await prisma.user.create({
    data: { name: "Alice Reyes", email: "alice@example.com" },
  });

  const ben = await prisma.user.create({
    data: { name: "Ben Santos", email: "ben@example.com" },
  });

  const cara = await prisma.user.create({
    data: { name: "Cara Lim", email: "cara@example.com" },
  });

  const tech = await prisma.category.create({ data: { name: "Tech" } });
  const updates = await prisma.category.create({ data: { name: "Updates" } });
  const general = await prisma.category.create({ data: { name: "General" } });

  await prisma.post.createMany({
    data: [
      {
        title: "Welcome Post",
        content: "First post content.",
        published: true,
        userId: alice.id,
        categoryId: general.id,
      },
      {
        title: "Draft Thoughts",
        content: "This is a draft.",
        published: false,
        userId: alice.id,
        categoryId: updates.id,
      },
      {
        title: "Prisma Basics",
        content: "Learning relations in Prisma.",
        published: true,
        userId: ben.id,
        categoryId: tech.id,
      },
      {
        title: "Tech Notes",
        content: "Some notes here.",
        published: true,
        userId: ben.id,
        categoryId: tech.id,
      },
      {
        title: "Random Update",
        content: null,
        published: false,
        userId: cara.id,
        categoryId: updates.id,
      },
    ],
  });

  console.log("Seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

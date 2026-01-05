require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error("DATABASE_URL is not set");

const adapter = new PrismaBetterSqlite3({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

async function run() {
  const allPostsWithAuthors = await prisma.post.findMany({
    include: { user: true, category: true },
    orderBy: { id: "asc" },
  });

  const publishedPosts = await prisma.post.findMany({
    where: { published: true },
    include: { user: true, category: true },
    orderBy: { id: "asc" },
  });

  const alice = await prisma.user.findUnique({
    where: { email: "alice@example.com" },
    select: { id: true, email: true },
  });

  const postsForUser = await prisma.post.findMany({
    where: { userId: alice.id },
    include: { category: true },
    orderBy: { id: "asc" },
  });

  const postCountsPerUser = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      _count: { select: { posts: true } },
    },
    orderBy: { id: "asc" },
  });

  const categoryName = "Tech";

  const postsByCategory = await prisma.post.findMany({
    where: { category: { name: categoryName } },
    include: { user: true, category: true },
    orderBy: { id: "asc" },
  });

  const publishedByCategory = await prisma.post.findMany({
    where: { published: true, category: { name: categoryName } },
    include: { user: true, category: true },
    orderBy: { id: "asc" },
  });

  const page = 1;
  const pageSize = 2;

  const paginatedPosts = await prisma.post.findMany({
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { user: true, category: true },
    orderBy: { id: "asc" },
  });

  console.log("\n1) All posts with authors:");
  console.dir(allPostsWithAuthors, { depth: null });

  console.log("\n2) Published posts:");
  console.dir(publishedPosts, { depth: null });

  console.log(`\n3) Posts for userId=${alice.id} (email=${alice.email}):`);
  console.dir(postsForUser, { depth: null });

  console.log("\n4) Post counts per user:");
  console.dir(postCountsPerUser, { depth: null });

  console.log(`\nOptional) Posts in category="${categoryName}":`);
  console.dir(postsByCategory, { depth: null });

  console.log(`\nOptional) Published posts in category="${categoryName}":`);
  console.dir(publishedByCategory, { depth: null });

  console.log(`\nOptional) Paginated posts (page=${page}, pageSize=${pageSize}):`);
  console.log(JSON.stringify(paginatedPosts, null, 2));
}

run()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
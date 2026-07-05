import "dotenv/config";

import type { DbTransaction } from "../../lib/db/types";

import { createPrismaClient } from "../../lib/db/create-prisma-client";

import { ReadStatus } from "@prisma/client";

import { DEMO_USER, SEED_LIBRARY } from "./data/books";
import { GENRE_NAMES } from "./data/genres";
import type { SeedBook } from "./types";
import { slugify } from "./utils/slugify";

async function seedGenres(db: DbTransaction): Promise<void> {
  await db.genre.createMany({
    data: GENRE_NAMES.map((name) => ({
      name,
      slug: slugify(name),
    })),
    skipDuplicates: true,
  });
}

async function seedDemoUser(db: DbTransaction) {
  return db.user.upsert({
    where: { email: DEMO_USER.email },
    create: {
      name: DEMO_USER.name,
      email: DEMO_USER.email,
    },
    update: {
      name: DEMO_USER.name,
    },
  });
}

async function upsertAuthors(db: DbTransaction, names: readonly string[]) {
  return Promise.all(
    names.map((name) =>
      db.author.upsert({
        where: { name },
        create: { name },
        update: {},
      }),
    ),
  );
}

async function findGenresByNames(db: DbTransaction, names: readonly string[]) {
  const slugs = names.map(slugify);

  const genres = await db.genre.findMany({
    where: { slug: { in: slugs } },
  });

  if (genres.length !== slugs.length) {
    throw new Error("Seed genres missing. Run genre seed first.");
  }

  return genres;
}

async function upsertBook(db: DbTransaction, book: SeedBook) {
  const authors = await upsertAuthors(db, book.authors);
  const genres = await findGenresByNames(db, book.genres);

  return db.book.upsert({
    where: { isbn: book.isbn },
    create: {
      title: book.title,
      isbn: book.isbn,
      description: book.description,
      pageCount: book.pageCount,
      publishedYear: book.publishedYear,
      authors: {
        create: authors.map((author) => ({ authorId: author.id })),
      },
      genres: {
        create: genres.map((genre) => ({ genreId: genre.id })),
      },
    },
    update: {
      title: book.title,
      description: book.description,
      pageCount: book.pageCount,
      publishedYear: book.publishedYear,
    },
  });
}

function buildUserBookDates(status: ReadStatus, pageCount: number) {
  const isActive =
    status === ReadStatus.READING || status === ReadStatus.FINISHED;

  return {
    personalRating: status === ReadStatus.FINISHED ? 5 : null,
    currentPage:
      status === ReadStatus.READING ? Math.floor(pageCount / 2) : null,
    startedAt: isActive ? new Date("2026-01-15") : null,
    finishedAt: status === ReadStatus.FINISHED ? new Date("2026-03-01") : null,
  };
}

async function seedLibraryEntry(
  db: DbTransaction,
  userId: string,
  book: SeedBook,
  status: ReadStatus,
) {
  const record = await upsertBook(db, book);

  await db.userBook.upsert({
    where: {
      userId_bookId: { userId, bookId: record.id },
    },
    create: {
      userId,
      bookId: record.id,
      status,
      ...buildUserBookDates(status, book.pageCount),
    },
    update: {
      status,
      ...buildUserBookDates(status, book.pageCount),
    },
  });

  return record;
}

async function main(): Promise<void> {
  const prisma = createPrismaClient({
    connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  });

  console.log("Seeding BookHub database...\n");

  try {
    await prisma.$transaction(async (tx) => {
      await seedGenres(tx);
      const demoUser = await seedDemoUser(tx);

      for (const { book, status } of SEED_LIBRARY) {
        await seedLibraryEntry(tx, demoUser.id, book, status);
        console.log(`  book: "${book.title}" (${status})`);
      }
    });

    console.log(`\n  genres: ${GENRE_NAMES.length}`);
    console.log(`  books:  ${SEED_LIBRARY.length}`);
    console.log(`  user:   ${DEMO_USER.email}`);
    console.log("\nSeed complete.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Seed failed:", error);
  process.exit(1);
});

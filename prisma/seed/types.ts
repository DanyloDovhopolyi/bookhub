import type { ReadStatus } from "@prisma/client";

export { ReadStatus } from "@prisma/client";

/** Seed fixture shape — not a 1:1 DB row (authors/genres are resolved separately). */
export type SeedBook = {
  title: string;
  isbn: string;
  description: string;
  pageCount: number;
  publishedYear: number;
  authors: readonly string[];
  genres: readonly string[];
};

export type SeedBookWithStatus = {
  book: SeedBook;
  status: ReadStatus;
};

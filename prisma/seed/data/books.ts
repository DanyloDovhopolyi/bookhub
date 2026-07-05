import { ReadStatus } from "@prisma/client";

import type { SeedBookWithStatus } from "../types";

export const DEMO_USER = {
  email: "demo@bookhub.local",
  name: "Demo Reader",
} as const;

export const SEED_LIBRARY = [
  {
    status: ReadStatus.FINISHED,
    book: {
      title: "1984",
      isbn: "9780451524935",
      description:
        "A dystopian social science fiction novel about totalitarian control.",
      pageCount: 328,
      publishedYear: 1949,
      authors: ["George Orwell"],
      genres: ["Fiction", "Science Fiction", "Classic"],
    },
  },
  {
    status: ReadStatus.READING,
    book: {
      title: "The Hobbit",
      isbn: "9780547928227",
      description:
        "A fantasy adventure following Bilbo Baggins on an unexpected journey.",
      pageCount: 310,
      publishedYear: 1937,
      authors: ["J.R.R. Tolkien"],
      genres: ["Fantasy", "Fiction", "Classic"],
    },
  },
  {
    status: ReadStatus.WANT_TO_READ,
    book: {
      title: "Atomic Habits",
      isbn: "9780735211292",
      description:
        "Practical strategies for building good habits and breaking bad ones.",
      pageCount: 320,
      publishedYear: 2018,
      authors: ["James Clear"],
      genres: ["Self-Help", "Non-Fiction"],
    },
  },
  {
    status: ReadStatus.FINISHED,
    book: {
      title: "Sapiens",
      isbn: "9780062316097",
      description:
        "A brief history of humankind from the Stone Age to the modern era.",
      pageCount: 443,
      publishedYear: 2011,
      authors: ["Yuval Noah Harari"],
      genres: ["History", "Non-Fiction"],
    },
  },
  {
    status: ReadStatus.WANT_TO_READ,
    book: {
      title: "The Name of the Rose",
      isbn: "9780156001311",
      description: "A historical mystery set in an Italian monastery in 1327.",
      pageCount: 512,
      publishedYear: 1980,
      authors: ["Umberto Eco"],
      genres: ["Mystery", "Fiction", "History"],
    },
  },
] as const satisfies ReadonlyArray<SeedBookWithStatus>;

export const GENRE_NAMES = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Fantasy",
  "Mystery",
  "Biography",
  "History",
  "Self-Help",
  "Poetry",
  "Classic",
] as const;

export type GenreName = (typeof GENRE_NAMES)[number];

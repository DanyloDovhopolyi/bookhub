import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

export type CreatePrismaClientOptions = {
  connectionString?: string;
};

function resolveConnectionString(override?: string): string {
  const connectionString =
    override ?? process.env.DATABASE_URL ?? process.env.DIRECT_URL;

  if (!connectionString) {
    throw new Error(
      "Missing database URL. Set DATABASE_URL or DIRECT_URL in .env",
    );
  }

  return connectionString;
}

export function createPrismaClient(
  options: CreatePrismaClientOptions = {},
): PrismaClient {
  const connectionString = resolveConnectionString(options.connectionString);
  const adapter = new PrismaPg(connectionString);

  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["warn", "error"]
        : ["error"],
  });
}

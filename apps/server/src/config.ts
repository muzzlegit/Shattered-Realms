import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const serverRoot = path.resolve(__dirname, "..");

function getNumber(value: string | undefined, fallback: number): number {
  if (value === undefined) return fallback;

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid numeric environment variable: ${value}`);
  }

  return parsed;
}

export const config = {
  environment: process.env.NODE_ENV ?? "development",

  port: getNumber(process.env.SERVER_PORT, 3000),

  database: {
    path: path.resolve(serverRoot, process.env.DATABASE_PATH ?? "./data/game.db"),
  },
};

import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { config } from "../config.js";

const databaseDirectory = path.dirname(config.database.path);

fs.mkdirSync(databaseDirectory, { recursive: true });

export const database = new Database(config.database.path);

database.pragma("journal_mode = WAL");
database.pragma("foreign_keys = ON");

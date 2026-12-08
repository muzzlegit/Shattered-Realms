import { AP_NAME } from "@shattered-realms/shared";
import { database } from "./database/database.js";

console.log("Application:", AP_NAME);
const result = database.prepare("SELECT sqlite_version() AS version").get() as {
  version: string;
};

console.log("Shattered Realms server started");
console.log("SQLite version:", result.version);

function shutdown() {
  console.log("Shutting down server...");

  database.close();

  console.log("Database connection closed");

  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

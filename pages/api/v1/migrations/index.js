import database from "infra/database.js";
import migrationsRunner from "node-pg-migrate";
import { join } from "node:path";

export default async function status(req, res) {
  let dbClient;
  const allowedMethods = ["GET", "POST"];
  if (!allowedMethods.includes(req.method)) {
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    dbClient = await database.getNewClient();
    const defaultOptions = {
      dbClient: dbClient,
      dryRun: true,
      dir: join("infra", "migrations"),
      direction: "up",
      migrationsTable: "pgmigrations",
      verbose: true,
    };

    if (req.method === "GET") {
      const pendingMigrations = await migrationsRunner(defaultOptions);
      return res.status(200).json(pendingMigrations);
    }

    if (req.method === "POST") {
      const migratedMigrations = await migrationsRunner({
        ...defaultOptions,
        dryRun: false,
      });
      if (migratedMigrations.length > 0) {
        return res.status(201).json(migratedMigrations);
      }

      return res.status(200).json(migratedMigrations);
    }
  } catch (err) {
    console.error(err);
    throw new Error("Failed to connect to the database");
  } finally {
    dbClient.end();
  }
}

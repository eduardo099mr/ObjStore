import database from "infra/database.js";

export default async function status(req, res) {
  const updatedAt = new Date().toISOString();

  const server = await database.query("SHOW server_version;");
  const serverVersion = server.rows[0].server_version;

  const maxConnections = await database.query("SHOW max_connections;");
  const maxConnectionsValue = parseInt(maxConnections.rows[0].max_connections);

  const databaseName = process.env.POSTGRES_DB;
  const openedConnections = await database.query({
    text: "SELECT COUNT(*)::int FROM pg_stat_activity WHERE datname = $1;",
    values: [databaseName],
  });
  const openedConnectionsValue = openedConnections.rows[0].count;

  return res.status(200).json({
    updated_at: updatedAt,
    dependencies: {
      version: serverVersion,
      max_connections: maxConnectionsValue,
      opened_connections: openedConnectionsValue,
    },
  });
}

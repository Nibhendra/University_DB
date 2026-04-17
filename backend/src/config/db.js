const sql = require("mssql");

const rawServer = process.env.DB_SERVER || "localhost";
const serverParts = rawServer.split("\\");
const serverHost = serverParts[0] || "localhost";
const instanceFromServer = serverParts[1];
const instanceName = process.env.DB_INSTANCE || instanceFromServer;

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: serverHost,
  database: process.env.DB_DATABASE || "UniversityDB",
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  },
  options: {
    instanceName,
    encrypt: process.env.DB_ENCRYPT === "true",
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE !== "false"
  }
};

let pool;

async function getPool() {
  if (!pool) {
    pool = await sql.connect(config);
  }
  return pool;
}

async function testConnection() {
  const currentPool = await getPool();
  await currentPool.request().query("SELECT 1 AS Connected");
}

module.exports = { sql, getPool, testConnection };

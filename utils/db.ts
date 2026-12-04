
import sql, { ConnectionPool } from 'mssql';
import 'dotenv/config';

let pool: ConnectionPool | null = null;
export async function getDbPool(): Promise<ConnectionPool> {
  if (pool?.connected) {
    return pool;
  }
  
  console.log('DB Server:', process.env.DB_SERVER);
  console.log('DB Name:', process.env.DB_NAME);
  console.log('DB User loaded:', Boolean(process.env.DB_USER));
  console.log('DB Password loaded:', Boolean(process.env.DB_PASSWORD));

  const config: sql.config = {
    server: process.env.DB_SERVER || 'localhost',
    port: Number(process.env.DB_PORT || 1433),
    database: process.env.DB_NAME || 'SmartShopDB',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    options: {
      encrypt: process.env.DB_ENCRYPT === 'true',
      trustServerCertificate:
        process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
    },
    pool: {
      max: 5,
      min: 0,
      idleTimeoutMillis: 30000,
    },
  };

  if (!config.user || !config.password) {
    throw new Error('Database credentials are missing from .env');
  }

  pool = await new sql.ConnectionPool(config).connect();

  return pool;
}

export async function closeDbPool(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
  }
}

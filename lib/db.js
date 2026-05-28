import { Pool } from "pg";

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "civic_db",
  password: "7192Dcvf",
  port: 5432,
});
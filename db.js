// db.js
import dotenv from "dotenv";
import pkg from "pg";
const { Pool } = pkg;

dotenv.config();

const pool = new Pool({
  user: process.env.SUPABASE_USER,
  password: process.env.SUPABASE_PASSWORD,
  host: process.env.SUPABASE_HOST,
  port: process.env.SUPABASE_PORT,
  database: process.env.SUPABASE_DB,
  ssl: { rejectUnauthorized: false }, // required for Supabase
});

pool.connect()
  .then(() => console.log("✅ Connected to Supabase PostgreSQL"))
  .catch(err => console.error("❌ DB Connection Error:", err.message));

export default pool;

import pg from "pg";
import { getMigrations } from "better-auth/db/migration";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
try {
  const migration = await getMigrations({ database: pool });
  await migration.runMigrations();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS applications (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
      company varchar(100) NOT NULL, role varchar(120) NOT NULL,
      status text NOT NULL CHECK (status IN ('Applied','Interviewing','Offer','Rejected')),
      applied_on date NOT NULL, notes varchar(4000) NOT NULL DEFAULT '',
      interview_at timestamptz
    );
    CREATE INDEX IF NOT EXISTS applications_owner_date ON applications(user_id, applied_on DESC);
  `);
  console.log("Account, session, and application schema ready.");
} finally {
  await pool.end();
}

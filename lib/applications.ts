import { sql } from "./db";
import type { Application } from "@/app/dashboard-data";

export async function listApplications(userId: string): Promise<Application[]> {
  return await sql`SELECT id, company, role, status, applied_on::text AS date, notes,
    to_char(interview_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS interview
    FROM applications WHERE user_id = ${userId} ORDER BY applied_on DESC, id` as Application[];
}

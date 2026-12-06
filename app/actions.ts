"use server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { sql } from "@/lib/db";
import { stages } from "./dashboard-data";

async function owner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Sign in again to continue.");
  return session.user.id;
}
export async function saveApplication(form: FormData) {
  const userId = await owner();
  const value = (key: string) => String(form.get(key) ?? "").trim();
  const company = value("company"), role = value("role"), status = value("status");
  const date = value("date"), notes = value("notes"), interview = value("interview") || null;
  const parsed = new Date(date + "T00:00:00Z");
  if (!company || company.length > 100 || !role || role.length > 120 || notes.length > 4000 ||
      !stages.some(s => s.name === status) || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(+parsed) || parsed.toISOString().slice(0,10) !== date ||
      (interview && !Number.isFinite(Date.parse(interview)))) return { error: "Check the application details and dates." };
  const id = value("id");
  const rows = id
    ? await sql`UPDATE applications SET company=${company}, role=${role}, status=${status}, applied_on=${date}, notes=${notes}, interview_at=${interview} WHERE id=${id} AND user_id=${userId} RETURNING id`
    : await sql`INSERT INTO applications(user_id,company,role,status,applied_on,notes,interview_at) VALUES(${userId},${company},${role},${status},${date},${notes},${interview}) RETURNING id`;
  if (!rows.length) return { error: "This application is no longer available." };
  return { id: String(rows[0].id) };
}
export async function deleteApplication(id: string) {
  const userId = await owner();
  await sql`DELETE FROM applications WHERE id=${id} AND user_id=${userId}`;
}

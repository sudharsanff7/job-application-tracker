import { betterAuth } from "better-auth";
import { Pool } from "@neondatabase/serverless";

const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
const google = clientId && clientSecret ? { clientId, clientSecret } : undefined;
export const googleEnabled = Boolean(google);
export const auth = betterAuth({
  appName: "JobTrack",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  database: new Pool({ connectionString: process.env.DATABASE_URL, max: 4 }),
  emailAndPassword: { enabled: true, minPasswordLength: 10 },
  account: { accountLinking: { enabled: false } },
  socialProviders: google ? { google } : {},
});

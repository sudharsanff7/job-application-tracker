import { Suspense } from "react";
import { headers } from "next/headers";
import { auth, googleEnabled } from "@/lib/auth";
import { listApplications } from "@/lib/applications";
import { Dashboard } from "./dashboard";
import { SignIn } from "./sign-in";
import Loading from "./loading";

async function Workspace() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return <SignIn googleEnabled={googleEnabled}/>;
  const records = await listApplications(session.user.id);
  const now = new Date();
  return <Dashboard records={records} name={session.user.name} today={now.toISOString().slice(0,10)} now={now.getTime()}/>;
}
export default function Home() {
  return <Suspense fallback={<Loading/>}><Workspace/></Suspense>;
}

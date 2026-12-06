"use client";
import { useState, type FormEvent } from "react";
import { authClient } from "./auth-client";

export function SignIn({ googleEnabled }: { googleEnabled: boolean }) {
  const [register, setRegister] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email")).trim();
    const password = String(fields.get("password"));
    setBusy(true);
    setError("");
    try {
      const result = register
        ? await authClient.signUp.email({ email, password, name: String(fields.get("name")).trim() })
        : await authClient.signIn.email({ email, password });
      if (result.error) setError(register ? "Could not create this account. Check the details or try signing in." : "Sign-in failed. Check your email and password.");
      else window.location.replace("/");
    } catch { setError("Connection failed. Please try again."); }
    finally { setBusy(false); }
  }
  async function google() {
    setError(""); setBusy(true);
    try {
      const result = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
      if (result.error) throw new Error();
    } catch { setError("Google sign-in could not start. Please try again."); setBusy(false); }
  }
  return <main className="authPage"><section className="panel authCard">
    <div className="brand"><span className="brandMark"><i/><i/><i/></span>JobTrack</div>
    <h1>{register ? "Create your account" : "Sign in to JobTrack"}</h1>
    <p className="subtitle">Manage your applications and upcoming interviews.</p>
    {googleEnabled && <button className="secondary" disabled={busy} onClick={google}>Continue with Google</button>}
    <form onSubmit={submit}>
      {register && <label>Name<input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*"/></label>}
      <label>Email<input type="email" name="email" autoComplete="email" required/></label>
      <label>Password<input type="password" name="password" autoComplete={register ? "new-password" : "current-password"} required minLength={register ? 10 : undefined} maxLength={128}/></label>
      {register && <small>Use at least 10 characters.</small>}
      <p role="alert">{error}</p><button className="primary" disabled={busy}>{busy ? "Please wait…" : register ? "Create account" : "Sign in"}</button>
    </form>
    <button className="textAction" disabled={busy} onClick={() => { setRegister(!register); setError(""); }}>{register ? "Already registered? Sign in" : "Create an account"}</button>
  </section></main>;
}

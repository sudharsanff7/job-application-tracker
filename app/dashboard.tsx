"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "./auth-client";
import { saveApplication, deleteApplication } from "./actions";
import { Activity } from "./activity";
import { Icon, type IconName } from "./dashboard-icon";
import { formatDate, type Application, stages } from "./dashboard-data";

const links = [
  ["overview", "Overview", "overview"],
  ["applications", "Applications", "briefcase"],
  ["interviews", "Interviews", "calendar"],
  ["analytics", "Analytics", "chart"],
] as const;
const metricIcons: IconName[] = ["briefcase", "clock", "calendar", "offer", "close"];

export function Dashboard({ records, name, today, now }: { records: Application[]; name: string; today: string; now: number }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Application | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [formKey, setFormKey] = useState(0);
  const interviews = records.filter(r => r.interview && Date.parse(r.interview) >= now).sort((a,b) => a.interview!.localeCompare(b.interview!));
  const interviewDate = (date: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(new Date(date)) + " UTC";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [compact, setCompact] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("overview");
  const dialog = useRef<HTMLDialogElement>(null);
  const [announcement, setAnnouncement] = useState("");
  const distribution = stages.map(stage => ({ ...stage, count: records.filter(row => row.status === stage.name).length }));
  const metrics = [{ label: "Total applications", count: records.length }, ...distribution];
  const search = query.trim().toLowerCase();
  const visible = records.filter(row =>
    (filter === "All" || row.status === filter) &&
    [row.company, row.role].some(value => value.toLowerCase().includes(search))
  ).sort((a,b) => b.date.localeCompare(a.date));
  function openForm(row: Application | null) {
    setEditing(row); setError(""); setFormKey(key => key + 1);
    dialog.current?.showModal();
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const time = String(data.get("interview") || "");
    if (time) data.set("interview", time + ":00Z");
    setBusy(true); setError("");
    try {
      const result = await saveApplication(data);
      if (result.error) { setError(result.error); return; }
      setAnnouncement("Application saved."); setFilter("All"); setQuery("");
      dialog.current?.close(); router.refresh();
    } catch { setError("Could not save. Check your connection and sign-in status, then retry."); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!editing || !window.confirm("Delete the application for " + editing.company + "?")) return;
    setBusy(true);
    try {
      await deleteApplication(editing.id); dialog.current?.close();
      setAnnouncement("Application deleted."); router.refresh();
    } catch { setError("Could not delete this application. Please retry."); }
    finally { setBusy(false); }
  }
  async function signOut() {
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error();
      window.location.replace("/");
    } catch { setAnnouncement("Sign-out failed. Please try again."); }
  }

  return <div className={"workspace" + (compact ? " compact" : "") + (mobile ? " mobileOpen" : "")}>
    <a className="skip" href="#main">Skip to dashboard</a>
    {mobile && <button className="scrim" aria-label="Close navigation" onClick={() => setMobile(false)} />}
    <aside className="side" id="navigation" onKeyDown={e => { if (e.key === "Escape") setMobile(false); }}>
      <a className="brand" aria-label="JobTrack overview" href="#overview" onClick={() => { setActive("overview"); setMobile(false); }}>
        <span className="brandMark"><i/><i/><i/></span><span className="navText">JobTrack</span>
      </a>
      <div className="sideLabel navText">Workspace</div>
      <nav>{links.map(([id,label,icon]) => <a key={id} title={label} aria-label={label} aria-current={active === id ? "location" : undefined} href={"#" + id} onClick={() => { setActive(id); setMobile(false); }}><Icon name={icon}/><span className="navText">{label}</span></a>)}</nav>
      <div className="profile"><span className="avatar">{name.charAt(0).toUpperCase()}</span><div className="navText"><strong>{name}</strong><small>Personal workspace</small></div></div>
    </aside>
    <div className="body">
      <header><div className="headerGroup"><button className="icon desktopToggle" aria-label="Toggle sidebar" aria-expanded={!compact} onClick={() => setCompact(!compact)}><Icon name="collapse"/></button><button className="icon mobileToggle" aria-label="Toggle navigation" aria-expanded={mobile} aria-controls="navigation" onClick={() => setMobile(!mobile)}><Icon name="menu"/></button><span>Workspace</span><b>/</b><strong>Overview</strong></div>
      <div className="headerGroup"><button className="secondary" onClick={signOut}>Sign out</button><details className="notifications"><summary aria-label="Notifications"><Icon name="bell"/></summary><div className="popover"><h2>Notifications</h2><p>{interviews.length ? "Next interview: " + interviews[0].company + " · " + interviewDate(interviews[0].interview!) : "No upcoming interviews."}</p><a href="#interviews" onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>View interview →</a></div></details></div></header>
      <main id="main"><section className="welcome" id="overview"><div><p className="date"><Icon name="calendar"/> {formatDate(today)}</p><h1>Welcome back, {name.split(" ")[0]}.</h1><p>Your job search at a glance.</p></div><button className="primary" onClick={() => openForm(null)}><Icon name="plus"/>Add application</button></section>
      <p role="status" className={announcement ? "notice" : "sr-only"}>{announcement}</p>
      <section className="metrics" aria-label="Application statistics">{metrics.map((metric, i) => <div className={"metric m" + i} key={metric.label}><div className="metricIcon"><Icon name={metricIcons[i]}/></div><span>{metric.label}</span><strong>{metric.count}</strong></div>)}</section>
      <div className="charts"><Activity records={records} today={today}/><section className="panel"><h2>Status distribution</h2><p className="subtitle">Across all applications</p><div className="breakdown"><div className="donut"><svg viewBox="0 0 100 100" aria-hidden="true">{distribution.map((stage,i) => {
        const offset = distribution.slice(0,i).reduce((sum,s) => sum+s.count,0)*100/Math.max(1,records.length);
        const length = stage.count*100/Math.max(1,records.length);
        return <circle key={stage.name} cx="50" cy="50" r="41" pathLength="100" fill="none" stroke={stage.color} strokeWidth="12" strokeDasharray={Math.max(0,length-1) + " " + (100-Math.max(0,length-1))} strokeDashoffset={-offset} transform="rotate(-90 50 50)"/>;
      })}</svg><strong>{records.length}<small>Total</small></strong></div><ul>{distribution.map(stage => <li key={stage.name}><i style={{background:stage.color}}/>{stage.name}<b>{stage.count}</b></li>)}</ul></div></section></div>
      <div className="lower"><section className="panel applications" id="applications"><h2>Recent applications</h2><div className="filters"><label className="search"><Icon name="search"/><input aria-label="Search applications" placeholder="Search company or role" value={query} onChange={e => setQuery(e.target.value)}/></label><select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}><option value="All">All statuses</option>{stages.map(s => <option key={s.name}>{s.name}</option>)}</select></div>
      <div className="tableScroll"><table><thead><tr><th>Company / role</th><th>Status</th><th>Applied</th><th>Actions</th></tr></thead><tbody>{visible.map(row => <tr key={row.id}><td><div className="company"><span className="monogram">{row.company.charAt(0).toUpperCase()}</span><div><strong>{row.company}</strong><small>{row.role}</small></div></div></td><td><span className={"pill " + row.status}>{row.status}</span></td><td>{formatDate(row.date)}</td><td><button className="textAction" aria-label={"Edit " + row.company} onClick={() => openForm(row)}>Edit</button></td></tr>)}</tbody></table></div>
      {!visible.length && <div className="empty"><strong>{records.length ? "No matching applications" : "Add your first application to start tracking."}</strong>{records.length > 0 && <button onClick={() => { setFilter("All"); setQuery(""); }}>Clear filters</button>}</div>}<p className="count">{visible.length} of {records.length} applications</p></section>
      <section className="panel schedule" id="interviews"><h2>Upcoming interviews</h2>{interviews.length ? interviews.map(row => <div className="appointment" key={row.id}><Icon name="calendar"/><div><strong>{row.company}</strong><small>{row.role}</small><small>{interviewDate(row.interview!)}</small></div></div>) : <p className="subtitle">Set an interview time on an application to see it here.</p>}</section></div>
      </main></div>
      <dialog ref={dialog} aria-labelledby="addTitle"><form key={formKey} onSubmit={submit}>
        <div className="panelHeading"><h2 id="addTitle">{editing ? "Edit application" : "Add application"}</h2><button className="icon" type="button" aria-label="Close form" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div>
        <input type="hidden" name="id" value={editing?.id || ""}/>
        <label>Company<input name="company" required maxLength={100} defaultValue={editing?.company}/></label>
        <label>Role<input name="role" required maxLength={120} defaultValue={editing?.role}/></label>
        <label>Status<select name="status" defaultValue={editing?.status}>{stages.map(s => <option key={s.name}>{s.name}</option>)}</select></label>
        <label>Applied on<input type="date" name="date" required defaultValue={editing?.date ?? today}/></label>
        <label>Interview time (UTC)<input type="datetime-local" name="interview" defaultValue={editing?.interview?.slice(0,16)}/></label>
        <label>Notes<textarea name="notes" rows={3} maxLength={4000} defaultValue={editing?.notes}/></label>
        <p role="alert">{error}</p><div className="panelHeading">{editing && <button type="button" className="danger" disabled={busy} onClick={remove}>Delete application</button>}<button className="primary" disabled={busy}>{busy ? "Saving…" : "Save application"}</button></div>
      </form></dialog>
  </div>;
}

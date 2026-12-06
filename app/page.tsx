
"use client";

import { useMemo, useState } from "react";

const applications = [
  { company: "Google", role: "Software Engineer", status: "Interviewing", date: "Dec 04, 2026", logo: "G", color: "bg-red-50 text-red-600" },
  { company: "Microsoft", role: "Frontend Developer", status: "Applied", date: "Dec 03, 2026", logo: "M", color: "bg-blue-50 text-blue-600" },
  { company: "Amazon", role: "Software Developer", status: "Offer", date: "Dec 02, 2026", logo: "A", color: "bg-orange-50 text-orange-600" },
  { company: "Infosys", role: "Full Stack Developer", status: "Rejected", date: "Dec 01, 2026", logo: "I", color: "bg-indigo-50 text-indigo-600" },
];

const stats = [
  { label: "Total Applications", value: "48", icon: "▤", note: "Applications tracked", color: "bg-blue-50 text-blue-600" },
  { label: "Interviews", value: "12", icon: "◎", note: "Great progress!", color: "bg-purple-50 text-purple-600" },
  { label: "Offers Received", value: "03", icon: "♧", note: "Keep it going!", color: "bg-emerald-50 text-emerald-600" },
  { label: "Rejected", value: "08", icon: "↗", note: "Every step counts", color: "bg-rose-50 text-rose-600" },
];

const statusStyles: Record<string, string> = {
  Applied: "bg-blue-50 text-blue-700",
  Interviewing: "bg-purple-50 text-purple-700",
  Offer: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-rose-50 text-rose-700",
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.role.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || app.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <main className="min-h-screen bg-[#f6f8fc] text-slate-800">

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white px-6 py-8 md:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg shadow-blue-200">
            J
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">JobTrack</h1>
            <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">CAREER WORKSPACE</p>
          </div>
        </div>

        <p className="mb-3 mt-12 text-[10px] font-bold tracking-[2px] text-slate-400">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700">
            <span className="text-lg">▦</span> Dashboard
          </a>
          <a href="#applications" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 transition hover:bg-slate-50 hover:text-blue-600">
            <span className="text-lg">▤</span> Applications
          </a>
          <a href="#applications" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 transition hover:bg-slate-50 hover:text-blue-600">
            <span className="text-lg">◷</span> Interviews
          </a>
        </nav>

        <p className="mb-3 mt-10 text-[10px] font-bold tracking-[2px] text-slate-400">
          PREFERENCES
        </p>

        <nav>
          <a href="#" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 transition hover:bg-slate-50">
            <span>⚙</span> Settings
          </a>
        </nav>

        <div className="mt-auto rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white">
          <div className="mb-3 text-2xl">✦</div>
          <h3 className="font-bold">Stay focused!</h3>
          <p className="mt-2 text-xs leading-5 text-blue-100">
            Every application brings you closer to your next opportunity.
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-2/3 rounded-full bg-white" />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">S</div>
          <div>
            <p className="text-sm font-bold">My Workspace</p>
            <p className="text-xs text-slate-400">Personal account</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <section className="md:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur md:px-10">
          <div>
            <p className="text-xs font-medium text-slate-400">WORKSPACE / OVERVIEW</p>
            <h2 className="mt-1 text-lg font-bold">Dashboard</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden rounded-xl border border-slate-200 px-4 py-2 text-xs text-slate-500 sm:block">
              ✦ Your career journey
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              S
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-8 p-5 md:p-10">

          {/* Welcome */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-blue-600">YOUR CAREER JOURNEY</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                Welcome back! 👋
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Here's what's happening with your job search.
              </p>
            </div>
            <a href="#applications" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700">
              View applications →
            </a>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
                <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
                  {stat.value}
                </h3>
                <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
              </div>
            ))}
          </div>

          {/* Progress card */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">Application overview</h3>
                  <p className="mt-1 text-xs text-slate-400">Your current job search activity</p>
                </div>
                <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">2026</span>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {[
                  ["48", "Applications"],
                  ["12", "Interviews"],
                  ["03", "Offers"],
                  ["08", "Rejected"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="text-2xl font-extrabold text-slate-800">{value}</p>
                    <p className="mt-1 text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="w-[45%] bg-blue-500" />
                <div className="w-[25%] bg-purple-500" />
                <div className="w-[12%] bg-emerald-500" />
                <div className="w-[18%] bg-rose-400" />
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>🔵 Applied</span>
                <span>🟣 Interviewing</span>
                <span>🟢 Offers</span>
                <span>🔴 Rejected</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-6 text-white shadow-lg shadow-blue-200">
              <p className="text-sm font-medium text-blue-100">YOUR NEXT MILESTONE</p>
              <h3 className="mt-5 text-2xl font-bold">Keep moving forward.</h3>
              <p className="mt-3 text-sm leading-6 text-blue-100">
                Stay consistent, follow up with recruiters and prepare for your next interview.
              </p>
              <div className="mt-7 rounded-xl bg-white/15 p-4">
                <p className="text-xs text-blue-100">Total opportunities tracked</p>
                <p className="mt-1 text-3xl font-extrabold">48</p>
              </div>
            </div>
          </div>

          {/* Applications table */}
          <div id="applications" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Recent applications</h2>
                <p className="mt-1 text-xs text-slate-400">Keep track of your latest opportunities.</p>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                Sample data
              </span>
            </div>

            <div className="flex flex-wrap gap-3 p-5">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or position..."
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
              >
                {["All", "Applied", "Interviewing", "Offer", "Rejected"].map((status) => (
                  <option key={status} value={status}>{status === "All" ? "All statuses" : status}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Company</th>
                    <th className="px-6 py-4 font-semibold">Position</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Applied date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApplications.map((app) => (
                    <tr key={app.company} className="transition hover:bg-slate-50">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold ${app.color}`}>
                            {app.logo}
                          </div>
                          <span className="font-semibold text-slate-800">{app.company}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-slate-500">{app.role}</td>
                      <td className="px-6 py-5">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[app.status]}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-slate-500">{app.date}</td>
                    </tr>
                  ))}
                  {filteredApplications.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                        No applications found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">
              Showing {filteredApplications.length} of {applications.length} sample applications
            </div>
          </div>

          <footer className="pb-5 text-center text-xs text-slate-400">
            © 2026 JobTrack · Organize your career journey.
          </footer>

        </div>
      </section>
    </main>
  );
}


const applications = [
  { company: "Google", role: "Software Engineer", status: "Interviewing", date: "Dec 04, 2026" },
  { company: "Microsoft", role: "Frontend Developer", status: "Applied", date: "Dec 03, 2026" },
  { company: "Amazon", role: "Software Developer", status: "Offer", date: "Dec 02, 2026" },
  { company: "Infosys", role: "Full Stack Developer", status: "Rejected", date: "Dec 01, 2026" },
];

const stats = [
  { label: "Total Applications", value: 48, color: "text-blue-600", icon: "📁" },
  { label: "Interviews", value: 12, color: "text-purple-600", icon: "🎯" },
  { label: "Offers", value: 3, color: "text-green-600", icon: "🏆" },
  { label: "Rejected", value: 8, color: "text-red-600", icon: "📉" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-white p-6 md:block">
        <h1 className="text-2xl font-bold text-blue-700">JobTrack</h1>
        <p className="mt-2 text-xs text-slate-400">JOB APPLICATION MANAGER</p>

        <nav className="mt-10 space-y-3">
          <a href="#" className="block rounded-lg bg-blue-50 px-4 py-3 font-semibold text-blue-700">▦ Dashboard</a>
          <a href="#applications" className="block rounded-lg px-4 py-3 text-slate-600 hover:bg-slate-100">▤ Applications</a>
          <a href="#applications" className="block rounded-lg px-4 py-3 text-slate-600 hover:bg-slate-100">⚙ Settings</a>
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-blue-50 p-4">
          <p className="font-semibold text-blue-800">Stay organized!</p>
          <p className="mt-1 text-sm text-slate-600">Keep track of every opportunity.</p>
        </div>
      </aside>

      <section className="md:ml-64">
        <header className="flex items-center justify-between border-b bg-white px-5 py-5 md:px-10">
          <div>
            <h2 className="text-xl font-bold">Dashboard</h2>
            <p className="text-sm text-slate-500">Welcome to your job search workspace.</p>
          </div>
          <div className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            My Workspace
          </div>
        </header>

        <div className="p-5 md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Overview</h2>
              <p className="mt-1 text-slate-500">Your job search at a glance.</p>
            </div>
            <a href="#applications" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
              + View Applications
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <p className={`mt-4 text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          <div id="applications" className="mt-10 rounded-xl border bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Recent Applications</h2>
                <p className="mt-1 text-sm text-slate-500">Your latest job application activity.</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                Sample data
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] text-left text-sm">
                <thead>
                  <tr className="border-b text-slate-500">
                    <th className="px-3 py-4">Company</th>
                    <th className="px-3 py-4">Position</th>
                    <th className="px-3 py-4">Status</th>
                    <th className="px-3 py-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app.company} className="border-b last:border-0 hover:bg-slate-50">
                      <td className="px-3 py-5 font-semibold">{app.company}</td>
                      <td className="px-3 py-5 text-slate-600">{app.role}</td>
                      <td className="px-3 py-5">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          app.status === "Offer" ? "bg-green-100 text-green-700" :
                          app.status === "Rejected" ? "bg-red-100 text-red-700" :
                          app.status === "Interviewing" ? "bg-purple-100 text-purple-700" :
                          "bg-blue-100 text-blue-700"
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-3 py-5 text-slate-500">{app.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-slate-400">
            JobTrack · Your career journey, organized.
          </p>
        </div>
      </section>
    </main>
  );
}

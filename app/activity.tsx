import { type Application } from "./dashboard-data";

export function Activity({ records, today }: { records: Application[]; today: string }) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(today + "T00:00:00Z");
    day.setUTCDate(day.getUTCDate() + index - 6);
    const date = day.toISOString().slice(0, 10);
    return { date, count: records.filter(row => row.date <= date).length };
  });
  const max = Math.max(4, Math.ceil(days[6].count / 4) * 4);
  const points = days.map((day, i) => [34 + i * 76, 133 - day.count / max * 112]);
  const line = points.map(([x, y], i) => (i ? "L" : "M") + x + " " + y).join(" ");
  return <section className="panel activity" id="analytics">
    <div className="panelHeading"><h2>Application activity</h2><span className="range">Last 7 days</span></div>
    <p className="subtitle">Cumulative applications</p>
    <svg className="plot" viewBox="0 0 514 160" role="img" aria-label={days.map(day => day.date + ", " + day.count + " applications").join(". ")}>
      <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7465dd" stopOpacity=".28"/><stop offset="1" stopColor="#7465dd" stopOpacity=".025"/></linearGradient></defs>
      {[0,1,2,3,4].map(tick => <g key={tick}><line x1="34" x2="490" y1={133-tick*28} y2={133-tick*28} stroke="#e6e6ed" strokeDasharray="4 4"/><text x="9" y={137-tick*28}>{tick*max/4}</text></g>)}
      <path d={line + " L490 133 L34 133 Z"} fill="url(#area)"/><path d={line} fill="none" stroke="#6858cc" strokeWidth="3" strokeLinejoin="round"/>
      {points.map(([x,y], i) => <g key={x}><circle cx={x} cy={y} r="4" fill="white" stroke="#6858cc" strokeWidth="2"/><text x={x} y="155" textAnchor="middle">{new Date(days[i].date).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" })}</text></g>)}
    </svg>
  </section>;
}

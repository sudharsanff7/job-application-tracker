export const stages = [
  { name: "Applied", label: "Pending", color: "#6860cb" },
  { name: "Interviewing", label: "Interviews", color: "#34828e" },
  { name: "Offer", label: "Offers received", color: "#428361" },
  { name: "Rejected", label: "Rejected", color: "#bd6576" },
] as const;

export type Application = {
  id: string;
  company: string;
  role: string;
  status: typeof stages[number]["name"];
  date: string;
  notes: string;
  interview: string | null;
};
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}

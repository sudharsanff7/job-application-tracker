const paths = {
  overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  briefcase: "M3 8h18v12H3z M8 8V5h8v3 M3 12q9 5 18 0 M12 13v3",
  calendar: "M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18",
  chart: "M4 3v17h17 M8 15l4-5 3 2 6-7",
  collapse: "M3 4h18v16H3z M9 4v16",
  bell: "M5 17h14l-2-3v-4a5 5 0 0 0-10 0v4z M10 20q2 2 4 0",
  plus: "M12 5v14 M5 12h14",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 6v6l4 2",
  offer: "M5 4h14v16H5z M8 12l3 3 5-6",
  close: "M6 6l12 12 M18 6L6 18",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M15 15l6 6",
  menu: "M3 6h18 M3 12h18 M3 18h18",
  video: "M3 6h12v12H3z M15 10l6-4v12l-6-4",
};
export type IconName = keyof typeof paths;
export function Icon({ name }: { name: IconName }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

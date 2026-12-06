import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobTrack · Career workspace",
  description: "Track applications, interviews, and offers in your career workspace.",
  icons: { icon: "/jobtrack.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}

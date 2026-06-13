import type { Metadata, Viewport } from "next";

import { AppBootstrap } from "@/components/layout/app-bootstrap";
import { ShellEnhancements } from "@/components/layout/shell-enhancements";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { ToastViewport } from "@/components/ui/toast-viewport";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Questify Tracker",
  description: "A playful personal progress tracker for AI learning, DSA, projects, fitness, career growth, and daily momentum.",
  applicationName: "Questify Tracker",
  keywords: ["tracker", "learning", "ai engineer", "dsa", "projects", "fitness", "career"],
  metadataBase: new URL("https://questify.local"),
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    title: "Questify Tracker",
    description: "Track quests, learning paths, DSA practice, projects, workouts, and career momentum in one bright local-first app.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Questify Tracker",
    description: "Track quests, learning paths, DSA practice, projects, workouts, and career momentum in one bright local-first app."
  }
};

export const viewport: Viewport = {
  themeColor: "#10bdb4"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppBootstrap />
        <ShellEnhancements />
        <ToastViewport />
        <div className="min-h-screen p-3 sm:p-5">
          <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1800px] gap-3 sm:gap-4 lg:min-h-[calc(100vh-2.5rem)] lg:gap-5">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col gap-3 pt-16 sm:gap-4 sm:pt-20 lg:gap-5 lg:pt-0">
              <TopBar />
              <main className="flex-1">{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}

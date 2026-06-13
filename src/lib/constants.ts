import type { NavItem } from "@/types/tracker";

export const navItems: NavItem[] = [
  { href: "/", label: "Home", icon: "home", description: "Your quest dashboard and daily momentum." },
  { href: "/daily", label: "Daily Compass", icon: "layoutGrid", description: "Core habits, streaks, and daily checkpoints." },
  { href: "/guide", label: "Guide & FAQ", icon: "circleHelp", description: "Learn what each section does and how to use the tracker well." },
  { href: "/learning", label: "Learning Map", icon: "map", description: "Track topic progress across every learning path." },
  { href: "/ai-engineer", label: "AI Engineer Quest", icon: "rocket", description: "Master roadmap, weekly reviews, and guided milestones." },
  { href: "/dsa", label: "DSA Arena", icon: "code2", description: "Problem-solving streaks, reviews, and challenge flow." },
  { href: "/projects", label: "Projects Lab", icon: "folderKanban", description: "Build, ship, and track your portfolio projects." },
  { href: "/career", label: "Career Hub", icon: "briefcaseBusiness", description: "Applications, networking, and interview pipeline." },
  { href: "/revision", label: "Revision Cave", icon: "bookOpen", description: "Spaced repetition and confidence-based reviews." },
  { href: "/mock-interview", label: "Mock Interview", icon: "messageSquareCode", description: "Practice sessions, scores, and focus areas." },
  { href: "/fitness", label: "Fitness Garden", icon: "dumbbell", description: "Workout momentum, calories, and health streaks." },
  { href: "/social-coding", label: "Social Coding", icon: "graduationCap", description: "Track coding growth and community visibility." },
  { href: "/resources", label: "Resource Vault", icon: "libraryBig", description: "Curated links, courses, hackathons, and communities." },
  { href: "/reports", label: "Reports", icon: "chartColumn", description: "Weekly and monthly progress snapshots." },
  { href: "/settings", label: "Settings", icon: "settings", description: "Preferences, theme behavior, and future sync controls." }
];

export const routeAccentMap: Record<string, string> = {
  "/": "Quest dashboard",
  "/daily": "Daily streak systems",
  "/guide": "Help and walkthroughs",
  "/learning": "Topic progress paths",
  "/ai-engineer": "Long-form roadmap",
  "/dsa": "Problem-solving flow",
  "/projects": "Shipping momentum",
  "/career": "Application pipeline",
  "/revision": "Review rhythm",
  "/mock-interview": "Practice reflections",
  "/fitness": "Movement consistency",
  "/social-coding": "Online growth",
  "/resources": "Curated vault",
  "/reports": "Analytics snapshot",
  "/settings": "Control center"
};

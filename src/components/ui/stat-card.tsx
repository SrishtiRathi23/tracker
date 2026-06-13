import {
  Activity,
  BarChart3,
  BellRing,
  BookMarked,
  BookOpenCheck,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  ChartColumn,
  CheckCircle2,
  Clock3,
  Clock4,
  Compass,
  Database,
  Dumbbell,
  Flag,
  Flame,
  FolderKanban,
  FolderTree,
  Gauge,
  Github,
  HeartPulse,
  Layers3,
  Linkedin,
  MessageSquareCode,
  MessageSquareMore,
  Rocket,
  ShieldCheck,
  ShieldQuestion,
  SlidersHorizontal,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
  Users,
  UsersRound
} from "lucide-react";

import { GlassPanel } from "@/components/ui/glass-panel";
import { cn } from "@/lib/utils";

type StatCardProps = {
  iconName: string;
  label: string;
  value: string;
  detail: string;
  accent?: "teal" | "yellow" | "coral" | "green";
};

const accentMap = {
  teal: "bg-quest-teal/15 text-quest-teal",
  yellow: "bg-quest-yellow/20 text-[#B87900]",
  coral: "bg-quest-coral/15 text-quest-coral",
  green: "bg-quest-green/15 text-quest-green"
};

export function StatCard({ iconName, label, value, detail, accent = "teal" }: StatCardProps) {
  const renderIcon = () => {
    switch (iconName) {
      case "activity":
        return <Activity className="h-5 w-5" />;
      case "barChart3":
        return <BarChart3 className="h-5 w-5" />;
      case "bellRing":
        return <BellRing className="h-5 w-5" />;
      case "bookMarked":
        return <BookMarked className="h-5 w-5" />;
      case "bookOpenCheck":
        return <BookOpenCheck className="h-5 w-5" />;
      case "brain":
        return <Brain className="h-5 w-5" />;
      case "briefcaseBusiness":
        return <BriefcaseBusiness className="h-5 w-5" />;
      case "calendarDays":
        return <CalendarDays className="h-5 w-5" />;
      case "chartColumn":
        return <ChartColumn className="h-5 w-5" />;
      case "checkCircle2":
        return <CheckCircle2 className="h-5 w-5" />;
      case "clock3":
        return <Clock3 className="h-5 w-5" />;
      case "clock4":
        return <Clock4 className="h-5 w-5" />;
      case "compass":
        return <Compass className="h-5 w-5" />;
      case "database":
        return <Database className="h-5 w-5" />;
      case "dumbbell":
        return <Dumbbell className="h-5 w-5" />;
      case "flag":
        return <Flag className="h-5 w-5" />;
      case "flame":
        return <Flame className="h-5 w-5" />;
      case "folderKanban":
        return <FolderKanban className="h-5 w-5" />;
      case "folderTree":
        return <FolderTree className="h-5 w-5" />;
      case "gauge":
        return <Gauge className="h-5 w-5" />;
      case "github":
        return <Github className="h-5 w-5" />;
      case "heartPulse":
        return <HeartPulse className="h-5 w-5" />;
      case "layers3":
        return <Layers3 className="h-5 w-5" />;
      case "linkedin":
        return <Linkedin className="h-5 w-5" />;
      case "messageSquareCode":
        return <MessageSquareCode className="h-5 w-5" />;
      case "messageSquareMore":
        return <MessageSquareMore className="h-5 w-5" />;
      case "rocket":
        return <Rocket className="h-5 w-5" />;
      case "shieldCheck":
        return <ShieldCheck className="h-5 w-5" />;
      case "shieldQuestion":
        return <ShieldQuestion className="h-5 w-5" />;
      case "slidersHorizontal":
        return <SlidersHorizontal className="h-5 w-5" />;
      case "sparkles":
        return <Sparkles className="h-5 w-5" />;
      case "swords":
        return <Swords className="h-5 w-5" />;
      case "target":
        return <Target className="h-5 w-5" />;
      case "trendingUp":
        return <TrendingUp className="h-5 w-5" />;
      case "users":
        return <Users className="h-5 w-5" />;
      case "usersRound":
        return <UsersRound className="h-5 w-5" />;
      default:
        return <Sparkles className="h-5 w-5" />;
    }
  };

  return (
    <GlassPanel className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-quest-muted">{label}</p>
          <p className="mt-2 break-words text-2xl font-black text-quest-navy sm:text-3xl">{value}</p>
          <p className="mt-2 break-words text-sm leading-6 text-quest-muted">{detail}</p>
        </div>
        <div className={cn("shrink-0 rounded-2xl p-2.5 sm:p-3", accentMap[accent])}>
          {renderIcon()}
        </div>
      </div>
    </GlassPanel>
  );
}

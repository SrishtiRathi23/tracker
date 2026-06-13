import { BookOpen, Brain, BriefcaseBusiness, Dumbbell, FolderKanban, NotebookPen } from "lucide-react";

const actions = [
  { label: "Study", icon: "bookOpen", accent: "bg-quest-skyDeep/10 text-quest-skyDeep" },
  { label: "DSA", icon: "brain", accent: "bg-quest-yellow/20 text-[#A36A00]" },
  { label: "Workout", icon: "dumbbell", accent: "bg-quest-green/15 text-quest-green" },
  { label: "Revision", icon: "notebookPen", accent: "bg-quest-teal/15 text-quest-teal" },
  { label: "Project", icon: "folderKanban", accent: "bg-quest-coral/15 text-quest-coral" },
  { label: "Career", icon: "briefcaseBusiness", accent: "bg-slate-100 text-quest-navy" }
];

export function QuickActions({ variant = "grid" }: { variant?: "grid" | "compact" }) {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "bookOpen":
        return <BookOpen className="h-4 w-4" />;
      case "brain":
        return <Brain className="h-4 w-4" />;
      case "dumbbell":
        return <Dumbbell className="h-4 w-4" />;
      case "notebookPen":
        return <NotebookPen className="h-4 w-4" />;
      case "folderKanban":
        return <FolderKanban className="h-4 w-4" />;
      case "briefcaseBusiness":
        return <BriefcaseBusiness className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  if (variant === "compact") {
    return (
      <div className="flex flex-wrap gap-3">
        {actions.map(({ label, icon, accent }) => (
          <button
            key={label}
            className="inline-flex items-center gap-2 rounded-2xl border border-quest-stroke bg-white/90 px-4 py-2 text-sm font-bold text-quest-navy transition hover:-translate-y-0.5 hover:border-quest-teal"
            type="button"
          >
            <span className={`rounded-xl p-2 ${accent}`}>
              {renderIcon(icon)}
            </span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {actions.map(({ label, icon, accent }) => (
        <button
          key={label}
          className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-[22px] border border-quest-stroke bg-white/80 px-3 py-4 text-center text-sm font-bold text-quest-navy transition hover:-translate-y-0.5 hover:border-quest-teal sm:px-4"
          type="button"
        >
          <span className={`rounded-2xl p-3 ${accent}`}>
            {renderIcon(icon)}
          </span>
          <span className="break-words leading-5">{label}</span>
        </button>
      ))}
    </div>
  );
}

import { cn } from "@/lib/utils";

const toneMap: Record<string, string> = {
  Completed: "bg-quest-green/15 text-quest-green",
  "In Progress": "bg-quest-yellow/20 text-[#9A6A00]",
  Active: "bg-quest-teal/15 text-quest-teal",
  Planned: "bg-slate-100 text-quest-navy",
  "Not Started": "bg-slate-100 text-quest-navy",
  Saved: "bg-quest-skyDeep/10 text-quest-skyDeep",
  "Review Due": "bg-quest-coral/15 text-quest-coral",
  Upcoming: "bg-quest-yellow/20 text-[#9A6A00]"
};

export function StatusBadge({ value }: { value: string }) {
  return <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-bold", toneMap[value] ?? "bg-slate-100 text-quest-navy")}>{value}</span>;
}

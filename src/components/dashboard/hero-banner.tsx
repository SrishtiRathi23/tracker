"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Target } from "lucide-react";

import { Mascot } from "@/components/ui/mascot";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";

export function HeroBanner() {
  const animationsEnabled = useSettingsStore((state) => state.settings.animationsEnabled);
  const tasks = useTrackerStore((state) => state.tasks);
  const stats = useTrackerStore((state) => state.userStats);
  const today = new Date().toISOString().slice(0, 10);
  const todayTasks = tasks.filter((task) => task.date === today);
  const activeTasks = todayTasks.filter((task) => !task.done).length;

  return (
    <div className="relative overflow-hidden rounded-[34px] bg-white/78 px-5 py-6 shadow-card ring-1 ring-white/85 sm:px-7 sm:py-7 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(139,92,246,0.10),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(16,189,180,0.10),transparent_22%),radial-gradient(circle_at_82%_78%,rgba(255,200,61,0.10),transparent_20%)]" />
      <div className="relative grid gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-center">
        <div className="min-w-0">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold text-quest-skyDeep shadow-sm sm:text-sm">
            <Target className="h-4 w-4" />
            <span className="truncate">{activeTasks} active quests ready today</span>
          </div>
          <h2 className="mt-5 max-w-2xl text-4xl font-black leading-[0.95] text-quest-navy sm:text-5xl lg:text-6xl">
            Good morning,
            <br />
            <span className="bg-gradient-to-r from-[#6B5DFF] via-[#7B68EE] to-[#9A7CFF] bg-clip-text text-transparent">
              Explorer!
            </span>
            <span className="ml-2 inline-block text-quest-yellow">
              <Sparkles className="inline h-8 w-8 align-middle sm:h-10 sm:w-10" />
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-quest-muted sm:text-lg">
            Complete quests, build habits, and level up every day with a cleaner mission board built around your real progress.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-quest-muted">XP Earned</p>
              <p className="mt-1 text-xl font-black text-quest-navy">{stats.xp.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-quest-muted">Current Streak</p>
              <p className="mt-1 text-xl font-black text-quest-navy">{stats.streak} days</p>
            </div>
          </div>
        </div>
        <motion.div
          animate={animationsEnabled ? { y: [0, -8, 0] } : { y: 0 }}
          transition={animationsEnabled ? { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } : { duration: 0 }}
          className="relative flex min-h-[260px] items-center justify-center"
        >
          <div className="absolute right-6 top-6 rounded-full bg-white/95 p-3 text-[#9A7CFF] shadow-md">
            <Heart className="h-5 w-5 fill-current" />
          </div>
          <div className="absolute left-6 top-16 h-16 w-28 rounded-full bg-white/50 blur-[2px]" />
          <div className="absolute right-20 top-20 h-14 w-24 rounded-full bg-white/55 blur-[2px]" />
          <div className="absolute right-14 bottom-10 h-3 w-3 rounded-full bg-white/80" />
          <div className="absolute right-32 top-12 h-2 w-2 rounded-full bg-white/80" />
          <div className="absolute left-16 bottom-16 h-2.5 w-2.5 rounded-full bg-white/80" />
          <div className="rounded-[32px] bg-gradient-to-br from-white/65 to-white/25 p-3">
            <div className="scale-[0.95] sm:scale-100">
              <Mascot size="lg" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

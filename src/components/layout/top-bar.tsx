"use client";

import { useMemo } from "react";
import { Bell, Flame, Star, Volume2, VolumeX } from "lucide-react";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Mascot } from "@/components/ui/mascot";
import { playUiSound } from "@/lib/sounds";
import { getTodayLabel } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";

export function TopBar() {
  const today = useMemo(() => getTodayLabel(), []);
  const stats = useTrackerStore((state) => state.userStats);
  const trackerHydrated = useTrackerStore((state) => state.isHydrated);
  const soundOn = useSettingsStore((state) => state.settings.soundEnabled);
  const toggleSound = useSettingsStore((state) => state.toggleSound);
  const syncMode = useSettingsStore((state) => state.settings.syncMode);

  return (
    <GlassPanel className="flex flex-col gap-3 px-4 py-3 sm:px-5 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-quest-muted sm:text-sm sm:tracking-[0.22em]">Questify Tracker</p>
        <p className="mt-1 text-lg font-black text-quest-navy sm:text-xl">{today}</p>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-2 rounded-full border border-quest-stroke bg-white/85 px-3 py-2 sm:gap-3 sm:px-4">
          <Star className="h-4 w-4 shrink-0 text-quest-yellow" />
          <span className="truncate text-sm font-black text-quest-navy sm:text-base">{trackerHydrated ? `${stats.xp.toLocaleString()} XP` : "Loading XP..."}</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-quest-stroke bg-white/85 px-3 py-2 sm:gap-3 sm:px-4">
          <Flame className="h-4 w-4 shrink-0 text-quest-coral" />
          <span className="text-sm font-black text-quest-navy sm:text-base">{trackerHydrated ? stats.streak : "--"}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            void playUiSound(soundOn ? "tap" : "success", true);
            void toggleSound();
          }}
          className="inline-flex items-center gap-2 rounded-full border border-quest-stroke bg-white/85 px-3 py-2 text-sm font-bold text-quest-navy transition hover:border-quest-teal sm:px-4"
          aria-pressed={soundOn}
        >
          {soundOn ? <Volume2 className="h-4 w-4 text-quest-teal" /> : <VolumeX className="h-4 w-4 text-quest-muted" />}
          <span>{soundOn ? "Sound On" : "Sound Off"}</span>
        </button>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-quest-stroke bg-white/85 text-quest-muted transition hover:border-quest-teal hover:text-quest-teal sm:h-11 sm:w-11" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex min-w-0 items-center gap-2 rounded-full border border-quest-stroke bg-white/85 px-3 py-2 sm:gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-lime-100 sm:h-10 sm:w-10">
            <Mascot size="sm" />
          </div>
          <div className="min-w-0 pr-1">
            <p className="truncate text-sm font-black text-quest-navy">Explorer</p>
            <p className="truncate text-xs text-quest-muted">{syncMode === "offline-first" ? "Offline-first setup" : syncMode}</p>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}

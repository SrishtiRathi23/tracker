"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import { LoadingIntro } from "@/components/layout/loading-intro";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";

export function ShellEnhancements() {
  const [minimumIntroDone, setMinimumIntroDone] = useState(false);
  const trackerHydrated = useTrackerStore((state) => state.isHydrated);
  const settingsHydrated = useSettingsStore((state) => state.isHydrated);
  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);
  const introSeen = settings.introSeen;
  const introDelay = settings.animationsEnabled && !settings.minimumMode ? 1400 : 500;

  useEffect(() => {
    const timer = window.setTimeout(() => setMinimumIntroDone(true), introDelay);
    return () => window.clearTimeout(timer);
  }, [introDelay]);

  useEffect(() => {
    document.body.classList.toggle("minimum-mode", settings.minimumMode);
    document.body.classList.toggle("reduced-motion-mode", !settings.animationsEnabled);

    return () => {
      document.body.classList.remove("minimum-mode", "reduced-motion-mode");
    };
  }, [settings.animationsEnabled, settings.minimumMode]);

  useEffect(() => {
    if (trackerHydrated && settingsHydrated && minimumIntroDone && !introSeen) {
      void updateSettings({ introSeen: true });
    }
  }, [introSeen, minimumIntroDone, settingsHydrated, trackerHydrated, updateSettings]);

  const showIntro = !trackerHydrated || !settingsHydrated || (!minimumIntroDone && !introSeen);

  return <AnimatePresence>{showIntro ? <LoadingIntro animationsEnabled={settings.animationsEnabled} /> : null}</AnimatePresence>;
}

"use client";

import { useEffect, useRef } from "react";

import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";

export function AppBootstrap() {
  const boot = useTrackerStore((state) => state.boot);
  const hydrateSettings = useSettingsStore((state) => state.hydrate);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) {
      return;
    }

    hasStarted.current = true;

    void Promise.all([boot(), hydrateSettings()]);
  }, [boot, hydrateSettings]);

  return null;
}

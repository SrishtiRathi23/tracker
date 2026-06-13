"use client";

import { create } from "zustand";

import { defaultSettings } from "@/lib/seed";
import { getTrackerSnapshot, upsertSettings } from "@/lib/tracker-repository";
import type { AppSettings } from "@/types/tracker";

type SettingsState = {
  settings: AppSettings;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  updateSettings: (patch: Partial<AppSettings>) => Promise<void>;
  toggleSound: () => Promise<void>;
  toggleAnimations: () => Promise<void>;
  toggleMinimumMode: () => Promise<void>;
  toggleReminders: () => Promise<void>;
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: defaultSettings,
  isHydrated: false,
  hydrate: async () => {
    const snapshot = await getTrackerSnapshot();
    set({
      settings: snapshot.settings,
      isHydrated: true
    });
  },
  updateSettings: async (patch) => {
    const nextSettings = { ...get().settings, ...patch };
    set({ settings: nextSettings });
    await upsertSettings(nextSettings);
  },
  toggleSound: async () => {
    const nextSettings = {
      ...get().settings,
      soundEnabled: !get().settings.soundEnabled
    };
    set({ settings: nextSettings });
    await upsertSettings(nextSettings);
  },
  toggleAnimations: async () => {
    const nextSettings = {
      ...get().settings,
      animationsEnabled: !get().settings.animationsEnabled
    };
    set({ settings: nextSettings });
    await upsertSettings(nextSettings);
  },
  toggleMinimumMode: async () => {
    const nextSettings = {
      ...get().settings,
      minimumMode: !get().settings.minimumMode
    };
    set({ settings: nextSettings });
    await upsertSettings(nextSettings);
  },
  toggleReminders: async () => {
    const nextSettings = {
      ...get().settings,
      remindersEnabled: !get().settings.remindersEnabled
    };
    set({ settings: nextSettings });
    await upsertSettings(nextSettings);
  }
}));

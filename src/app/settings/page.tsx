"use client";

import { useRef, useState } from "react";
import { BellRing, Download, RotateCcw, Sparkles, Upload, Volume2 } from "lucide-react";

import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";
import { isTrackerSnapshot } from "@/lib/snapshot-validation";
import { playUiSound } from "@/lib/sounds";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { TrackerSnapshot } from "@/types/tracker";

export default function SettingsPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState("Everything is saved locally and ready.");
  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);
  const toggleSound = useSettingsStore((state) => state.toggleSound);
  const toggleAnimations = useSettingsStore((state) => state.toggleAnimations);
  const toggleMinimumMode = useSettingsStore((state) => state.toggleMinimumMode);
  const toggleReminders = useSettingsStore((state) => state.toggleReminders);
  const exportData = useTrackerStore((state) => state.exportData);
  const importData = useTrackerStore((state) => state.importData);
  const resetData = useTrackerStore((state) => state.resetData);
  const loadSampleData = useTrackerStore((state) => state.loadSampleData);

  const settingToggleClass =
    "flex items-center justify-between gap-4 rounded-[24px] border border-quest-stroke bg-white/80 px-5 py-4 transition hover:border-quest-teal";

  const handleExport = async () => {
    const snapshot = await exportData();
    const exportStamp = new Date().toISOString();
    const stampedSnapshot: TrackerSnapshot = {
      ...snapshot,
      settings: {
        ...snapshot.settings,
        lastExportedAt: exportStamp
      }
    };

    const response = await fetch("/api/backup/export", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(stampedSnapshot)
    });

    if (!response.ok) {
      throw new Error("Export failed");
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `questify-backup-${exportStamp.slice(0, 10)}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);

    await updateSettings({ lastExportedAt: exportStamp });
    await playUiSound("success", settings.soundEnabled);
    setStatusMessage("Backup exported successfully as an Excel workbook.");
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/backup/import", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Import failed");
      }

      const snapshot = (await response.json()) as unknown;

      if (!isTrackerSnapshot(snapshot)) {
        throw new Error("Invalid snapshot shape");
      }

      await importData(snapshot);
      await playUiSound("success", snapshot.settings.soundEnabled);
      setStatusMessage("Excel backup imported and applied.");
    } catch {
      setStatusMessage("That file could not be imported. Please use a Questify Excel backup file.");
    } finally {
      event.target.value = "";
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Clear all tracker data and return to a completely blank tracker? This will remove your current local progress.")) {
      return;
    }

    await resetData();
    await playUiSound("delete", settings.soundEnabled);
    setStatusMessage("Tracker cleared. You are back to a fresh blank tracker.");
  };

  const handleLoadSampleData = async () => {
    if (!window.confirm("Load the sample workbook data into the tracker? This will replace your current local progress.")) {
      return;
    }

    await loadSampleData();
    await playUiSound("success", settings.soundEnabled);
    setStatusMessage("Sample data loaded successfully.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Shape the tracker around your energy."
        description="Control sound, motion, backup safety, and focus mode without leaving the local-first experience."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard
          iconName="slidersHorizontal"
          label="Preferences"
          value={settings.minimumMode ? "Focused" : "Full View"}
          detail="Switch between a calm minimal dashboard and the complete tracker shell."
          accent="teal"
        />
        <StatCard
          iconName="database"
          label="Data Controls"
          value={settings.lastExportedAt ? "Backed Up" : "Local Only"}
          detail={settings.lastExportedAt ? `Last export: ${new Date(settings.lastExportedAt).toLocaleDateString()}` : "Export an Excel backup whenever you want an extra safety copy."}
          accent="yellow"
        />
        <StatCard
          iconName="bellRing"
          label="Reminders"
          value={settings.remindersEnabled ? "Enabled" : "Paused"}
          detail="Keep reminder intent saved now, so future notifications can honor your preference."
          accent="coral"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="Experience Controls" description="These changes save instantly and shape how the app feels across sessions.">
          <div className="space-y-3">
            <button type="button" className={settingToggleClass} onClick={() => void toggleSound()}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-quest-teal/12 p-3 text-quest-teal">
                  <Volume2 className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="font-black text-quest-navy">Sound cues</p>
                  <p className="text-sm text-quest-muted">Small taps for task completion and backup actions.</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-quest-navy">{settings.soundEnabled ? "On" : "Off"}</span>
            </button>

            <button type="button" className={settingToggleClass} onClick={() => void toggleAnimations()}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-quest-yellow/20 p-3 text-[#9A6A00]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="font-black text-quest-navy">Animation style</p>
                  <p className="text-sm text-quest-muted">Use calmer transitions for smoother loading on quieter sessions.</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-quest-navy">{settings.animationsEnabled ? "Animated" : "Calm"}</span>
            </button>

            <button type="button" className={settingToggleClass} onClick={() => void toggleMinimumMode()}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-quest-coral/16 p-3 text-quest-coral">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="font-black text-quest-navy">Minimum mode</p>
                  <p className="text-sm text-quest-muted">Trim the visual weight and keep the next action front and center.</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-quest-navy">{settings.minimumMode ? "Enabled" : "Disabled"}</span>
            </button>

            <button type="button" className={settingToggleClass} onClick={() => void toggleReminders()}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-quest-green/15 p-3 text-quest-green">
                  <BellRing className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="font-black text-quest-navy">Reminder intent</p>
                  <p className="text-sm text-quest-muted">Store whether future alerts should help you stay on pace.</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-quest-navy">{settings.remindersEnabled ? "Ready" : "Muted"}</span>
            </button>
          </div>
        </SectionCard>

        <SectionCard title="Backup and Sync" description="Keep your local progress safe and choose how future syncing should behave.">
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold uppercase tracking-[0.18em] text-quest-muted">Sync mode</span>
              <select
                value={settings.syncMode}
                onChange={(event) => void updateSettings({ syncMode: event.target.value as typeof settings.syncMode })}
                className="w-full rounded-[20px] border border-quest-stroke bg-white px-4 py-3 text-sm font-semibold text-quest-navy outline-none transition focus:border-quest-teal"
              >
                <option value="offline-first">Offline first</option>
                <option value="manual-sync">Manual sync</option>
                <option value="supabase-ready">Supabase ready</option>
              </select>
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => void handleExport()}
                className="inline-flex items-center justify-center gap-2 rounded-[20px] bg-quest-teal px-4 py-3 font-bold text-white shadow-soft transition hover:brightness-105"
              >
                <Download className="h-4 w-4" />
                Export Backup
              </button>
              <button
                type="button"
                onClick={handleImportClick}
                className="inline-flex items-center justify-center gap-2 rounded-[20px] border border-quest-stroke bg-white px-4 py-3 font-bold text-quest-navy transition hover:border-quest-teal"
              >
                <Upload className="h-4 w-4" />
                Import Backup
              </button>
            </div>

            <input ref={fileInputRef} type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="hidden" onChange={(event) => void handleImport(event)} />

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => void handleLoadSampleData()}
                className="inline-flex items-center justify-center gap-2 rounded-[20px] border border-quest-stroke bg-white px-4 py-3 font-bold text-quest-navy transition hover:border-quest-teal"
              >
                <Sparkles className="h-4 w-4" />
                Load Sample Data
              </button>
              <button
                type="button"
                onClick={() => void handleReset()}
                className="inline-flex items-center justify-center gap-2 rounded-[20px] border border-quest-stroke bg-white px-4 py-3 font-bold text-quest-coral transition hover:border-quest-coral"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Data
              </button>
            </div>

            <div className="rounded-[24px] border border-quest-stroke bg-[#F9FCFF] px-4 py-4 text-sm leading-6 text-quest-muted">{statusMessage}</div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

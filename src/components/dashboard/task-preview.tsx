"use client";

import { CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";

import { playUiSound } from "@/lib/sounds";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { Task } from "@/types/tracker";

const statusStyles: Record<string, string> = {
  Ready: "bg-quest-skyDeep/10 text-quest-skyDeep",
  "In Progress": "bg-quest-yellow/20 text-[#9A6A00]",
  Done: "bg-quest-green/15 text-quest-green"
};

function getTaskVisualStatus(task: Task) {
  if (task.done || task.status === "Completed") {
    return "Done";
  }

  if (task.status === "Active" || task.status === "In Progress") {
    return "In Progress";
  }

  return "Ready";
}

export function TaskPreview({ task, onEdit }: { task: Task; onEdit?: (task: Task) => void }) {
  const toggleTaskDone = useTrackerStore((state) => state.toggleTaskDone);
  const deleteTask = useTrackerStore((state) => state.deleteTask);
  const soundEnabled = useSettingsStore((state) => state.settings.soundEnabled);
  const visualStatus = getTaskVisualStatus(task);
  const toggleCompletion = async () => {
    await toggleTaskDone(task.id);
    await playUiSound(task.done ? "tap" : "success", soundEnabled);
  };

  return (
    <div className="grid gap-3 rounded-[24px] border border-quest-stroke bg-white/80 px-4 py-4 md:grid-cols-[auto_1fr_auto] md:items-center">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => void toggleCompletion()}
          aria-label={task.done ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
            task.done
              ? "border-quest-green bg-quest-green/10 text-quest-green"
              : "border-quest-skyDeep/30 bg-white text-quest-skyDeep hover:border-quest-teal hover:text-quest-teal"
          }`}
        >
          {task.done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
        </button>
        <div className="min-w-0">
          <p className={`break-words font-bold ${task.done ? "text-quest-muted line-through" : "text-quest-navy"}`}>
            {task.title}
          </p>
          <p className="break-words text-sm text-quest-muted">{task.type}</p>
        </div>
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-quest-muted">
          <span>Quest progress</span>
          <span>{task.progress}%</span>
        </div>
        <div className="h-3 rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-gradient-to-r from-quest-teal via-quest-skyDeep to-quest-yellow" style={{ width: `${task.progress}%` }} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:justify-end">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[visualStatus]}`}>{visualStatus}</span>
        <button
          type="button"
          className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
            task.done
              ? "border-quest-green/30 bg-quest-green/10 text-quest-green hover:border-quest-green hover:bg-quest-green/15"
              : "border-quest-teal/30 bg-quest-teal/10 text-quest-teal hover:border-quest-teal hover:bg-quest-teal/15"
          }`}
          onClick={() => void toggleCompletion()}
        >
          {task.done ? "Undo" : "Mark done"}
        </button>
        {onEdit ? (
          <button
            type="button"
            className="rounded-xl border border-quest-stroke p-2 text-quest-muted transition hover:border-quest-teal hover:text-quest-teal"
            aria-label={`Edit ${task.title}`}
            onClick={() => onEdit(task)}
          >
            <Pencil className="h-4 w-4" />
          </button>
        ) : null}
        <button
          className="rounded-xl border border-quest-stroke p-2 text-quest-muted transition hover:border-quest-coral hover:text-quest-coral"
          aria-label={`Delete ${task.title}`}
          onClick={async () => {
            if (!window.confirm(`Delete "${task.title}" from today's tasks?`)) {
              return;
            }

            await deleteTask(task.id);
            await playUiSound("delete", soundEnabled);
          }}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

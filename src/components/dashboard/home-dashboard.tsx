"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Brain,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Dumbbell,
  Flame,
  NotebookPen,
  PlusCircle
} from "lucide-react";

import { QuickActions } from "@/components/dashboard/quick-actions";
import { TaskPreview } from "@/components/dashboard/task-preview";
import { TaskFormModal, createEmptyTaskForm, formStateToTaskDraft, taskToFormState, type TaskFormState } from "@/components/tasks/task-form-modal";
import { EmptyState } from "@/components/ui/empty-state";
import { GlassPanel } from "@/components/ui/glass-panel";
import { playUiSound } from "@/lib/sounds";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { TaskType } from "@/types/tracker";

const dashboardTracks: Array<{
  type: TaskType;
  label: string;
  subtitle: string;
  iconAccent: string;
  barAccent: string;
  icon: React.ReactNode;
}> = [
  {
    type: "Study",
    label: "Study",
    subtitle: "Learn & Grow",
    iconAccent: "from-[#EFE7FF] to-white text-[#7B68EE]",
    barAccent: "from-[#C4B5FD] to-[#A78BFA]",
    icon: <BookOpen className="h-5 w-5" />
  },
  {
    type: "DSA",
    label: "DSA",
    subtitle: "Practice Daily",
    iconAccent: "from-[#E5F1FF] to-white text-[#3B82F6]",
    barAccent: "from-[#93C5FD] to-[#60A5FA]",
    icon: <Brain className="h-5 w-5" />
  },
  {
    type: "Workout",
    label: "Workout",
    subtitle: "Stay Fit",
    iconAccent: "from-[#E4F6EA] to-white text-[#2F9D65]",
    barAccent: "from-[#86EFAC] to-[#4ADE80]",
    icon: <Dumbbell className="h-5 w-5" />
  },
  {
    type: "Revision",
    label: "Revision",
    subtitle: "Recall & Master",
    iconAccent: "from-[#FFF0E2] to-white text-[#FF8A3D]",
    barAccent: "from-[#FDBA74] to-[#FB923C]",
    icon: <NotebookPen className="h-5 w-5" />
  },
  {
    type: "Career",
    label: "Career",
    subtitle: "Plan Ahead",
    iconAccent: "from-[#EFE7FF] to-white text-[#9A7CFF]",
    barAccent: "from-[#C4B5FD] to-[#A78BFA]",
    icon: <BriefcaseBusiness className="h-5 w-5" />
  }
];

export function HomeDashboard() {
  const tasks = useTrackerStore((state) => state.tasks);
  const userStats = useTrackerStore((state) => state.userStats);
  const isHydrated = useTrackerStore((state) => state.isHydrated);
  const addTask = useTrackerStore((state) => state.addTask);
  const updateTaskItem = useTrackerStore((state) => state.updateTaskItem);
  const settings = useSettingsStore((state) => state.settings);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskForm, setTaskForm] = useState<TaskFormState>(() => createEmptyTaskForm());

  const todayTasks = useMemo(() => tasks.filter((task) => task.date === new Date().toISOString().slice(0, 10)).slice(0, 10), [tasks]);
  const overallProgress = todayTasks.length
    ? Math.round(todayTasks.reduce((sum, task) => sum + task.progress, 0) / todayTasks.length)
    : 0;

  const focusTracks = dashboardTracks.map((track) => {
    const trackTasks = todayTasks.filter((task) => task.type === track.type);
    const completed = trackTasks.filter((task) => task.done).length;
    const total = trackTasks.length;
    const progress = trackTasks.length
      ? Math.round(trackTasks.reduce((sum, task) => sum + (task.done ? 100 : task.progress), 0) / trackTasks.length)
      : 0;

    return {
      ...track,
      completed,
      total,
      progress
    };
  });

  const streakDays = useMemo(
    () =>
      ["M", "T", "W", "T", "F", "S", "S"].map((label, index) => ({
        label,
        active: index < Math.min(userStats.streak, 7)
      })),
    [userStats.streak]
  );

  const saveTask = async () => {
    const draft = formStateToTaskDraft(taskForm);
    if (!draft.title || !draft.date) {
      return;
    }

    if (editingTaskId) {
      const current = tasks.find((task) => task.id === editingTaskId);
      if (!current) {
        return;
      }

      await updateTaskItem({
        ...current,
        ...draft,
        type: draft.type,
        xpReward: draft.xpReward ?? current.xpReward,
        updatedAt: new Date().toISOString()
      });
    } else {
      await addTask(draft);
    }

    setTaskModalOpen(false);
    setEditingTaskId(null);
    setTaskForm(createEmptyTaskForm());
    await playUiSound("success", settings.soundEnabled);
  };

  if (!isHydrated) {
    return (
      <div className="grid gap-6">
        <div className="grid gap-4 xl:grid-cols-5">
          {[1, 2, 3, 4, 5].map((item) => (
            <GlassPanel key={item} className="h-36 animate-pulse p-6">
              <div />
            </GlassPanel>
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.8fr_1.2fr]">
          {[1, 2, 3].map((item) => (
            <GlassPanel key={item} className="h-72 animate-pulse p-6">
              <div />
            </GlassPanel>
          ))}
        </div>
        <GlassPanel className="p-6">
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-24 animate-pulse rounded-[24px] bg-slate-100" />
            ))}
          </div>
        </GlassPanel>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-5">
        {focusTracks.map((track) => (
          <GlassPanel key={track.type} className="p-5">
            <div className={`inline-flex rounded-2xl bg-gradient-to-br p-3 ${track.iconAccent}`}>
              {track.icon}
            </div>
            <h3 className="mt-4 text-xl font-black text-quest-navy">{track.label}</h3>
            <p className="mt-1 text-sm text-quest-muted">{track.subtitle}</p>
            <p className="mt-6 text-sm font-semibold text-quest-muted">
              {track.completed} / {track.total} quests
            </p>
            <div className="mt-3 h-2 rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${track.barAccent}`}
                style={{ width: `${track.progress}%` }}
              />
            </div>
          </GlassPanel>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.8fr_1.2fr]">
        <GlassPanel className="p-6">
          <h2 className="text-2xl font-black text-quest-navy">Quick Log</h2>
          <p className="mt-2 text-sm leading-6 text-quest-muted">
            Log your activity in one tap and jump into the part of the tracker you want to update next.
          </p>
          <div className="mt-6">
            <QuickActions variant="compact" />
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <p className="text-sm text-quest-muted">Fast actions keep your momentum visible.</p>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-quest-teal shadow-sm transition hover:-translate-y-0.5"
              onClick={() => {
                setEditingTaskId(null);
                setTaskForm(createEmptyTaskForm());
                setTaskModalOpen(true);
              }}
            >
              <PlusCircle className="h-4 w-4" />
              Add Task
            </button>
          </div>
        </GlassPanel>

        <GlassPanel className="p-6">
          <h2 className="text-2xl font-black text-quest-navy">Streak</h2>
          <p className="mt-2 text-sm leading-6 text-quest-muted">Your recent consistency, shown as a simple weekly rhythm.</p>
          <div className="mt-6 flex justify-center">
            <div className="grid h-44 w-44 place-items-center rounded-full border border-quest-yellow/25 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(255,255,255,0.65))] shadow-sm">
              <div className="text-center">
                <Flame className="mx-auto h-10 w-10 text-quest-coral" />
                <p className="mt-3 text-5xl font-black text-quest-navy">{userStats.streak}</p>
                <p className="mt-1 text-sm font-semibold text-[#7B68EE]">Day Streak</p>
              </div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-7 gap-2">
            {streakDays.map((day) => (
              <div key={`${day.label}-${day.active ? "active" : "idle"}`} className="text-center">
                <p className="text-xs font-bold text-quest-muted">{day.label}</p>
                <div
                  className={`mx-auto mt-2 h-7 w-7 rounded-full border ${
                    day.active ? "border-[#A78BFA] bg-[#A78BFA]" : "border-quest-stroke bg-white"
                  }`}
                />
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-quest-navy">Progress Summary</h2>
              <p className="mt-2 text-sm leading-6 text-quest-muted">A cleaner view of how today and your tracker are moving together.</p>
            </div>
            <div className="rounded-full border border-quest-stroke bg-white px-3 py-1 text-xs font-bold text-quest-muted">
              This Week
            </div>
          </div>
          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-quest-muted">Overall Progress</p>
              <p className="text-3xl font-black text-[#7B68EE]">{overallProgress}%</p>
            </div>
            <div className="mt-3 h-3 rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] via-[#7B68EE] to-[#8B5CF6]"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-quest-muted">Great job! Keep the momentum going.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[22px] border border-quest-stroke bg-white/85 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#EFE7FF] p-3 text-[#8B5CF6]">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-black text-[#7B68EE]">{userStats.xp.toLocaleString()}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-quest-muted">XP Earned</p>
                </div>
              </div>
            </div>
            <div className="rounded-[22px] border border-quest-stroke bg-white/85 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#E6F8EB] p-3 text-quest-green">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-black text-quest-green">{userStats.questsDone}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-quest-muted">Quests Done</p>
                </div>
              </div>
            </div>
            <div className="rounded-[22px] border border-quest-stroke bg-white/85 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#E5F1FF] p-3 text-[#3B82F6]">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-black text-[#3B82F6]">
                    {Math.floor(userStats.timeSpentMinutes / 60)}h {userStats.timeSpentMinutes % 60}m
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-quest-muted">Time Spent</p>
                </div>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel className="p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-black text-quest-navy">Today&apos;s Tasks</h2>
            <p className="mt-2 text-sm leading-6 text-quest-muted">
              Keep the real checklist here so the new dashboard layout still stays useful.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {settings.minimumMode ? (
              <div className="rounded-full border border-quest-stroke bg-white px-4 py-2 text-sm font-bold text-quest-muted">
                Minimum Mode On
              </div>
            ) : null}
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white shadow-soft transition hover:brightness-105"
              onClick={() => {
                setEditingTaskId(null);
                setTaskForm(createEmptyTaskForm());
                setTaskModalOpen(true);
              }}
            >
              <PlusCircle className="h-4 w-4" />
              Add Task
            </button>
          </div>
        </div>
        {todayTasks.length > 0 ? (
          <div className="space-y-4">
            {todayTasks.map((task) => (
              <TaskPreview
                key={task.id}
                task={task}
                onEdit={(item) => {
                  setEditingTaskId(item.id);
                  setTaskForm(taskToFormState(item));
                  setTaskModalOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No tasks yet."
            description="Add your first task and Questify will keep it saved locally for your next session."
          />
        )}
      </GlassPanel>

      <TaskFormModal
        open={taskModalOpen}
        title={editingTaskId ? "Edit Task" : "Add Task"}
        form={taskForm}
        onChange={(key, value) => setTaskForm((current) => ({ ...current, [key]: value }))}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={() => void saveTask()}
      />
    </>
  );
}

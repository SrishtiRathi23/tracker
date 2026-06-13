"use client";

import { useState } from "react";

import { EmptyState } from "@/components/ui/empty-state";
import { TaskPreview } from "@/components/dashboard/task-preview";
import { TaskFormModal, createEmptyTaskForm, formStateToTaskDraft, taskToFormState, type TaskFormState } from "@/components/tasks/task-form-modal";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";
import { playUiSound } from "@/lib/sounds";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTrackerStore } from "@/store/useTrackerStore";

export default function DailyPage() {
  const tasks = useTrackerStore((state) => state.tasks);
  const addTask = useTrackerStore((state) => state.addTask);
  const updateTaskItem = useTrackerStore((state) => state.updateTaskItem);
  const userStats = useTrackerStore((state) => state.userStats);
  const soundEnabled = useSettingsStore((state) => state.settings.soundEnabled);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskForm, setTaskForm] = useState<TaskFormState>(() => createEmptyTaskForm());
  const today = new Date().toISOString().slice(0, 10);
  const todayTasks = tasks.filter((task) => task.date === today);
  const completed = todayTasks.filter((task) => task.done).length;
  const pending = todayTasks.length - completed;
  const focusMinutes = todayTasks.reduce((sum, task) => sum + (task.done ? 45 : Math.round((task.progress / 100) * 45)), 0);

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
    setTaskForm(createEmptyTaskForm(today));
    await playUiSound("success", soundEnabled);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Daily Compass"
        title="Guide the habits that keep every quest moving."
        description="This page reads from the live task store, so your daily view stays in sync with the dashboard and persisted local data."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="checkCircle2" label="Completed Today" value={`${completed}`} detail={`${pending} quests are still open for today.`} accent="green" />
        <StatCard iconName="clock3" label="Focus Minutes" value={`${focusMinutes} min`} detail="Estimated from the progress state of today's quests." accent="yellow" />
        <StatCard iconName="flame" label="Habit Streak" value={`${userStats.streak} days`} detail="Your streak is coming from the shared user stats model." accent="coral" />
      </div>
      <SectionCard
        title="Today's Checklist"
        description="These task rows are connected to the shared CRUD flow."
        action={
          <button
            type="button"
            onClick={() => {
              setEditingTaskId(null);
              setTaskForm(createEmptyTaskForm(today));
              setTaskModalOpen(true);
            }}
            className="rounded-full bg-quest-teal px-4 py-2 font-bold text-white"
          >
            Add Task
          </button>
        }
      >
        {todayTasks.length === 0 ? (
          <EmptyState title="No tasks yet." description="Add your first task to populate today's checklist." />
        ) : (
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
        )}
      </SectionCard>

      <TaskFormModal
        open={taskModalOpen}
        title={editingTaskId ? "Edit Task" : "Add Task"}
        form={taskForm}
        onChange={(key, value) => setTaskForm((current) => ({ ...current, [key]: value }))}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={() => void saveTask()}
      />
    </div>
  );
}

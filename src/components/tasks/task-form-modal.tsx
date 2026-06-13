"use client";

import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import type { FieldSchema } from "@/components/ui/field-renderer";
import type { Task, TaskDraft, TaskType } from "@/types/tracker";

const taskTypes: TaskType[] = ["Study", "DSA", "Workout", "Revision", "Career", "Social", "Project", "Note"];

const schema: FieldSchema[] = [
  { key: "title", label: "Title" },
  { key: "type", label: "Type", type: "select", options: taskTypes.map((value) => ({ label: value, value })) },
  { key: "date", label: "Date", type: "date" },
  { key: "target", label: "Target" },
  { key: "xpReward", label: "XP Reward", type: "number" },
  { key: "notes", label: "Notes", type: "textarea" }
];

export type TaskFormState = {
  title: string;
  type: TaskType;
  date: string;
  target: string;
  xpReward: string;
  notes: string;
};

export function createEmptyTaskForm(date = new Date().toISOString().slice(0, 10)): TaskFormState {
  return {
    title: "",
    type: "Note",
    date,
    target: "",
    xpReward: "20",
    notes: ""
  };
}

export function taskToFormState(task: Task): TaskFormState {
  return {
    title: task.title,
    type: task.type,
    date: task.date,
    target: task.target ?? "",
    xpReward: String(task.xpReward),
    notes: task.notes ?? ""
  };
}

export function formStateToTaskDraft(form: TaskFormState): TaskDraft {
  return {
    title: form.title.trim(),
    type: form.type,
    date: form.date,
    target: form.target.trim() || undefined,
    xpReward: form.xpReward ? Number(form.xpReward) : undefined,
    notes: form.notes.trim() || undefined
  };
}

export function TaskFormModal({
  open,
  title,
  form,
  onChange,
  onClose,
  onSubmit
}: {
  open: boolean;
  title: string;
  form: TaskFormState;
  onChange: (key: keyof TaskFormState, value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}) {
  return (
    <TrackerFormModal
      open={open}
      title={title}
      schema={schema}
      values={form}
      onChange={(key, value) => onChange(key as keyof TaskFormState, String(value ?? ""))}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

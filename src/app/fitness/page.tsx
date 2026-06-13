"use client";

import { useMemo, useState } from "react";
import { PencilLine, Plus, Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { TrackerCardGrid } from "@/components/ui/tracker-card-grid";
import { TrackerCrudPage } from "@/components/ui/tracker-crud-page";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { TrackerTable } from "@/components/ui/tracker-table";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { WorkoutLog, WorkoutLogDraft } from "@/types/tracker";

const filterOptions = ["All", "Done", "Pending"] as const;

const formSchema: FieldSchema[] = [
  { key: "date", label: "Date", type: "date" },
  { key: "day", label: "Day / Session" },
  { key: "workoutDone", label: "Workout Done", type: "checkbox" },
  { key: "caloriesConsumed", label: "Calories Consumed", type: "number" },
  { key: "currentWeightKg", label: "Current Weight (kg)", type: "number" },
  { key: "notes", label: "Notes", type: "textarea" }
];

type FormState = {
  date: string;
  day: string;
  workoutDone: boolean;
  caloriesConsumed: string;
  currentWeightKg: string;
  notes: string;
};

const emptyForm = (): FormState => ({
  date: "",
  day: "",
  workoutDone: false,
  caloriesConsumed: "",
  currentWeightKg: "",
  notes: ""
});

function toFormState(item?: WorkoutLog): FormState {
  return item
    ? {
        date: item.date,
        day: item.day,
        workoutDone: item.workoutDone,
        caloriesConsumed: item.caloriesConsumed ? String(item.caloriesConsumed) : "",
        currentWeightKg: item.currentWeightKg ? String(item.currentWeightKg) : "",
        notes: item.notes ?? ""
      }
    : emptyForm();
}

function toDraft(form: FormState): WorkoutLogDraft {
  return {
    date: form.date,
    day: form.day.trim(),
    workoutDone: form.workoutDone,
    caloriesConsumed: form.caloriesConsumed ? Number(form.caloriesConsumed) : undefined,
    currentWeightKg: form.currentWeightKg ? Number(form.currentWeightKg) : undefined,
    notes: form.notes.trim() || undefined
  };
}

export default function FitnessPage() {
  const workoutLogs = useTrackerStore((state) => state.workoutLogs);
  const addWorkoutLog = useTrackerStore((state) => state.addWorkoutLog);
  const updateWorkoutLogItem = useTrackerStore((state) => state.updateWorkoutLogItem);
  const deleteWorkoutLog = useTrackerStore((state) => state.deleteWorkoutLog);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof filterOptions)[number]>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<WorkoutLog | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return workoutLogs.filter((item) => {
      const currentStatus = item.workoutDone ? "Done" : "Pending";
      const matchesFilter = statusFilter === "All" ? true : currentStatus === statusFilter;
      const haystack = [item.day, item.notes, item.date].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [workoutLogs, search, statusFilter]);

  const completed = workoutLogs.filter((log) => log.workoutDone).length;
  const avgCalories = workoutLogs.length ? Math.round(workoutLogs.reduce((sum, log) => sum + (log.caloriesConsumed ?? 0), 0) / workoutLogs.length) : 0;
  const latestWeight = workoutLogs.at(-1)?.currentWeightKg ?? "--";

  const saveLog = async () => {
    const draft = toDraft(form);
    if (!draft.date || !draft.day) {
      return;
    }

    if (editingId) {
      const current = workoutLogs.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateWorkoutLogItem({
        ...current,
        ...draft,
        workoutDone: draft.workoutDone ?? current.workoutDone
      });
    } else {
      await addWorkoutLog(draft);
    }

    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fitness Garden"
        title="Track movement with energy, not pressure."
        description="Workout logs are now fully editable with search, status filters, calories, weight notes, and persistent history."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="dumbbell" label="Workout Logs" value={`${workoutLogs.length}`} detail={`${completed} workout${completed === 1 ? "" : "s"} are currently marked complete.`} accent="green" />
        <StatCard iconName="activity" label="Avg Calories" value={`${avgCalories}`} detail="A simple nutrition snapshot from the currently tracked logs." accent="yellow" />
        <StatCard iconName="heartPulse" label="Latest Weight" value={`${latestWeight}`} detail="This keeps your most recent logged body metric visible." accent="coral" />
      </div>

      <TrackerCrudPage
        title="Workout Logs"
        description="Track each session, keep weight and calorie context nearby, and update entries whenever your routine changes."
        search={search}
        onSearch={setSearch}
        filterValue={statusFilter}
        filterOptions={[...filterOptions]}
        onFilterChange={(value) => setStatusFilter(value as (typeof filterOptions)[number])}
        hasItems={filteredItems.length > 0}
        emptyTitle="No matching workout logs"
        emptyDescription="Try a different search or add a workout entry."
        action={
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(emptyForm());
              setFormOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Add Log
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredItems}
            columns={[
              { key: "day", header: "Day", render: (item) => <div><p className="font-black">{item.day}</p><p className="text-xs text-quest-muted">{item.date}</p></div> },
              { key: "status", header: "Status", render: (item) => <StatusBadge value={item.workoutDone ? "Completed" : "Planned"} /> },
              { key: "calories", header: "Calories", render: (item) => item.caloriesConsumed ?? "-" },
              { key: "weight", header: "Weight", render: (item) => (item.currentWeightKg ? `${item.currentWeightKg} kg` : "-") },
              {
                key: "actions",
                header: "Actions",
                render: (item) => (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => { setEditingId(item.id); setForm(toFormState(item)); setFormOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                  </div>
                )
              }
            ]}
          />
        </div>

        <div className="xl:hidden">
          <TrackerCardGrid>
            {filteredItems.map((log) => (
              <div key={log.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black text-quest-navy">{log.day}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{log.date}</p>
                  </div>
                  <StatusBadge value={log.workoutDone ? "Completed" : "Planned"} />
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                  {log.caloriesConsumed ? <span>{log.caloriesConsumed} cal</span> : null}
                  {log.currentWeightKg ? <span>{log.currentWeightKg} kg</span> : null}
                </div>
                {log.notes ? <p className="mt-3 text-sm leading-6 text-quest-muted">{log.notes}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => { setEditingId(log.id); setForm(toFormState(log)); setFormOpen(true); }} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">
                    <PencilLine className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(log)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </TrackerCardGrid>
        </div>
      </TrackerCrudPage>

      <TrackerFormModal
        open={formOpen}
        title={editingId ? "Edit Workout Log" : "Add Workout Log"}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value as never }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void saveLog()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete workout log?"
        description={deleteTarget ? `This will remove the log for ${deleteTarget.day} on ${deleteTarget.date}.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteWorkoutLog(deleteTarget.id);
        }}
      />
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { PencilLine, Plus, Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { OpenLinkButton } from "@/components/ui/open-link-button";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { TrackerCardGrid } from "@/components/ui/tracker-card-grid";
import { TrackerCrudPage } from "@/components/ui/tracker-crud-page";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { TrackerTable } from "@/components/ui/tracker-table";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { DSAProblem, DSAProblemDraft } from "@/types/tracker";

const filterOptions = ["All", "Not Started", "In Progress", "Completed", "Review Due"] as const;

const formSchema: FieldSchema[] = [
  { key: "number", label: "Problem Number", type: "number" },
  { key: "problemName", label: "Problem Name" },
  { key: "category", label: "Category" },
  {
    key: "difficulty",
    label: "Difficulty",
    type: "select",
    options: [
      { label: "Easy", value: "Easy" },
      { label: "Medium", value: "Medium" },
      { label: "Hard", value: "Hard" }
    ]
  },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: filterOptions.slice(1).map((value) => ({ label: value, value }))
  },
  { key: "dateSolved", label: "Date Solved", type: "date" },
  { key: "nextReview", label: "Next Review", type: "date" },
  { key: "timeMin", label: "Time (minutes)", type: "number" },
  { key: "xp", label: "XP", type: "number" },
  { key: "link", label: "Problem Link" },
  { key: "canRedoCold", label: "Can Redo Cold", type: "checkbox" },
  { key: "keyInsight", label: "Key Insight", type: "textarea" }
];

type FormState = {
  number: string;
  problemName: string;
  category: string;
  difficulty: DSAProblem["difficulty"];
  status: string;
  dateSolved: string;
  nextReview: string;
  timeMin: string;
  xp: string;
  link: string;
  canRedoCold: boolean;
  keyInsight: string;
};

const emptyForm = (): FormState => ({
  number: "",
  problemName: "",
  category: "",
  difficulty: "Easy",
  status: "Not Started",
  dateSolved: "",
  nextReview: "",
  timeMin: "",
  xp: "",
  link: "",
  canRedoCold: false,
  keyInsight: ""
});

function toFormState(item?: DSAProblem): FormState {
  if (!item) {
    return emptyForm();
  }

  return {
    number: item.number ? String(item.number) : "",
    problemName: item.problemName,
    category: item.category,
    difficulty: item.difficulty,
    status: item.status,
    dateSolved: item.dateSolved ?? "",
    nextReview: item.nextReview ?? "",
    timeMin: item.timeMin ? String(item.timeMin) : "",
    xp: String(item.xp),
    link: item.link ?? "",
    canRedoCold: Boolean(item.canRedoCold),
    keyInsight: item.keyInsight ?? ""
  };
}

function toDraft(form: FormState): DSAProblemDraft {
  return {
    number: form.number ? Number(form.number) : undefined,
    problemName: form.problemName.trim(),
    category: form.category.trim(),
    difficulty: form.difficulty,
    status: form.status as DSAProblem["status"],
    dateSolved: form.dateSolved || undefined,
    nextReview: form.nextReview || undefined,
    timeMin: form.timeMin ? Number(form.timeMin) : undefined,
    xp: form.xp ? Number(form.xp) : undefined,
    link: form.link.trim() || undefined,
    canRedoCold: form.canRedoCold,
    keyInsight: form.keyInsight.trim() || undefined
  };
}

export default function DsaPage() {
  const dsaProblems = useTrackerStore((state) => state.dsaProblems);
  const addDsaProblem = useTrackerStore((state) => state.addDsaProblem);
  const updateDsaProblemItem = useTrackerStore((state) => state.updateDsaProblemItem);
  const deleteDsaProblem = useTrackerStore((state) => state.deleteDsaProblem);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof filterOptions)[number]>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<DSAProblem | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return dsaProblems.filter((item) => {
      const matchesFilter = statusFilter === "All" ? true : item.status === statusFilter;
      const haystack = [item.problemName, item.category, item.keyInsight, item.link].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [dsaProblems, search, statusFilter]);

  const solved = dsaProblems.filter((problem) => problem.status === "Completed").length;
  const reviewDue = dsaProblems.filter((problem) => problem.status === "Review Due" || problem.nextReview).length;
  const categories = new Set(dsaProblems.map((problem) => problem.category)).size;

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setFormOpen(true);
  };

  const openEdit = (item: DSAProblem) => {
    setEditingId(item.id);
    setForm(toFormState(item));
    setFormOpen(true);
  };

  const handleSubmit = async () => {
    const draft = toDraft(form);
    if (!draft.problemName || !draft.category) {
      return;
    }

    if (editingId) {
      const current = dsaProblems.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateDsaProblemItem({
        ...current,
        ...draft,
        difficulty: draft.difficulty ?? current.difficulty,
        status: draft.status ?? current.status,
        xp: draft.xp ?? current.xp
      });
    } else {
      await addDsaProblem(draft);
    }

    setFormOpen(false);
    setForm(emptyForm());
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="DSA Arena"
        title="Turn practice problems into a visible quest loop."
        description="Every problem is now searchable, filterable, editable, and stored locally with review timing, links, and insight notes."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="brain" label="Problems Solved" value={`${solved}`} detail={`${dsaProblems.length} total problems are currently tracked.`} accent="teal" />
        <StatCard iconName="swords" label="Categories Covered" value={`${categories}`} detail="This helps you see whether your practice mix is too narrow." accent="yellow" />
        <StatCard iconName="shieldCheck" label="Review Due" value={`${reviewDue}`} detail="Problems with review status or a next-review date are surfaced here." accent="green" />
      </div>

      <TrackerCrudPage
        title="Tracked Problems"
        description="Add new problems, update status after practice, and keep direct problem links and spaced-review notes together."
        search={search}
        onSearch={setSearch}
        filterValue={statusFilter}
        filterOptions={[...filterOptions]}
        onFilterChange={(value) => setStatusFilter(value as (typeof filterOptions)[number])}
        hasItems={filteredItems.length > 0}
        emptyTitle="No matching DSA problems"
        emptyDescription="Try a different search or add a new problem to the arena."
        action={
          <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
            <Plus className="h-4 w-4" />
            Add Problem
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredItems}
            columns={[
              { key: "problem", header: "Problem", render: (item) => <div><p className="font-black">{item.problemName}</p><p className="text-xs text-quest-muted">{item.category}</p></div> },
              { key: "difficulty", header: "Difficulty", render: (item) => item.difficulty },
              { key: "status", header: "Status", render: (item) => <StatusBadge value={item.status} /> },
              { key: "review", header: "Review", render: (item) => item.nextReview ?? "-" },
              { key: "actions", header: "Actions", render: (item) => (
                <div className="flex flex-wrap gap-2">
                  <OpenLinkButton href={item.link} label={item.problemName} />
                  <button type="button" onClick={() => openEdit(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                  <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                </div>
              ) }
            ]}
          />
        </div>

        <div className="xl:hidden">
          <TrackerCardGrid>
            {filteredItems.map((problem) => (
              <div key={problem.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black text-quest-navy">{problem.problemName}</h3>
                    <p className="mt-1 text-sm text-quest-muted">
                      {problem.category} • {problem.difficulty}
                    </p>
                  </div>
                  <StatusBadge value={problem.status} />
                </div>
                {problem.keyInsight ? <p className="mt-3 text-sm leading-6 text-quest-muted">{problem.keyInsight}</p> : null}
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                  {problem.number ? <span>#{problem.number}</span> : null}
                  {problem.timeMin ? <span>{problem.timeMin} min</span> : null}
                  {problem.nextReview ? <span>Review {problem.nextReview}</span> : null}
                  <span>{problem.xp} XP</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <OpenLinkButton href={problem.link} label={problem.problemName} />
                  <button type="button" onClick={() => openEdit(problem)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">
                    <PencilLine className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(problem)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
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
        title={editingId ? "Edit DSA Problem" : "Add DSA Problem"}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void handleSubmit()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete DSA problem?"
        description={deleteTarget ? `This will remove "${deleteTarget.problemName}" from the arena.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteDsaProblem(deleteTarget.id);
        }}
      />
    </div>
  );
}

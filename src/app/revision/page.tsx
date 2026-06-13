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
import type { RevisionItem, RevisionItemDraft } from "@/types/tracker";

const filterOptions = ["All", "Planned", "In Progress", "Review Due", "Completed"] as const;

const formSchema: FieldSchema[] = [
  { key: "concept", label: "Concept" },
  { key: "category", label: "Category" },
  { key: "firstLearned", label: "First Learned", type: "date" },
  { key: "lastReviewed", label: "Last Reviewed", type: "date" },
  { key: "nextReviewDue", label: "Next Review Due", type: "date" },
  { key: "confidence", label: "Confidence (0-5)", type: "number" },
  { key: "status", label: "Status", type: "select", options: filterOptions.slice(1).map((value) => ({ label: value, value })) },
  { key: "notes", label: "Notes", type: "textarea" }
];

type FormState = Record<string, string>;

const emptyForm = (): FormState => ({
  concept: "",
  category: "",
  firstLearned: "",
  lastReviewed: "",
  nextReviewDue: "",
  confidence: "0",
  status: "Planned",
  notes: ""
});

function toFormState(item?: RevisionItem): FormState {
  return item
    ? {
        concept: item.concept,
        category: item.category,
        firstLearned: item.firstLearned ?? "",
        lastReviewed: item.lastReviewed ?? "",
        nextReviewDue: item.nextReviewDue ?? "",
        confidence: String(item.confidence),
        status: item.status,
        notes: item.notes ?? ""
      }
    : emptyForm();
}

function toDraft(form: FormState): RevisionItemDraft {
  return {
    concept: form.concept.trim(),
    category: form.category.trim(),
    firstLearned: form.firstLearned || undefined,
    lastReviewed: form.lastReviewed || undefined,
    nextReviewDue: form.nextReviewDue || undefined,
    confidence: form.confidence ? Number(form.confidence) : 0,
    status: form.status as RevisionItem["status"],
    notes: form.notes.trim() || undefined
  };
}

export default function RevisionPage() {
  const revisionItems = useTrackerStore((state) => state.revisionItems);
  const addRevisionItem = useTrackerStore((state) => state.addRevisionItem);
  const updateRevisionItemRecord = useTrackerStore((state) => state.updateRevisionItemRecord);
  const deleteRevisionItem = useTrackerStore((state) => state.deleteRevisionItem);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof filterOptions)[number]>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<RevisionItem | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return revisionItems.filter((item) => {
      const matchesFilter = statusFilter === "All" ? true : item.status === statusFilter;
      const haystack = [item.concept, item.category, item.notes].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [revisionItems, search, statusFilter]);

  const today = new Date().toISOString().slice(0, 10);
  const dueToday = revisionItems.filter((item) => item.nextReviewDue === today).length;
  const reviewDue = revisionItems.filter((item) => item.status === "Review Due").length;
  const avgConfidence = revisionItems.length ? (revisionItems.reduce((sum, item) => sum + item.confidence, 0) / revisionItems.length).toFixed(1) : "0";

  const saveItem = async () => {
    const draft = toDraft(form);
    if (!draft.concept || !draft.category) {
      return;
    }

    if (editingId) {
      const current = revisionItems.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateRevisionItemRecord({
        ...current,
        ...draft,
        confidence: draft.confidence ?? current.confidence,
        status: draft.status ?? current.status
      });
    } else {
      await addRevisionItem(draft);
    }

    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Revision Cave"
        title="Give review sessions a calm, confidence-based home."
        description="Revision entries are now fully manageable with search, filters, due dates, edits, and persistent notes."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="bookOpenCheck" label="Review Queue" value={`${revisionItems.length}`} detail="These are the concepts currently inside the revision system." accent="teal" />
        <StatCard iconName="clock4" label="Due Today" value={`${dueToday}`} detail={`${reviewDue} total items are marked as review due.`} accent="yellow" />
        <StatCard iconName="shieldQuestion" label="Avg Confidence" value={avgConfidence} detail="This helps you spot whether the cave is full of shaky topics or solid ones." accent="coral" />
      </div>

      <TrackerCrudPage
        title="Review Queue"
        description="Track what needs revision, how confident you feel, and when the next review session should happen."
        search={search}
        onSearch={setSearch}
        filterValue={statusFilter}
        filterOptions={[...filterOptions]}
        onFilterChange={(value) => setStatusFilter(value as (typeof filterOptions)[number])}
        hasItems={filteredItems.length > 0}
        emptyTitle="No matching revision items"
        emptyDescription="Try a different search or add a concept to the cave."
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
            Add Concept
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredItems}
            columns={[
              { key: "concept", header: "Concept", render: (item) => <div><p className="font-black">{item.concept}</p><p className="text-xs text-quest-muted">{item.category}</p></div> },
              { key: "status", header: "Status", render: (item) => <StatusBadge value={item.status} /> },
              { key: "confidence", header: "Confidence", render: (item) => `${item.confidence}/5` },
              { key: "review", header: "Next Review", render: (item) => item.nextReviewDue ?? "-" },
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
            {filteredItems.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black text-quest-navy">{item.concept}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.category}</p>
                  </div>
                  <StatusBadge value={item.status} />
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                  <span>Confidence {item.confidence}/5</span>
                  {item.nextReviewDue ? <span>Next {item.nextReviewDue}</span> : null}
                </div>
                {item.notes ? <p className="mt-3 text-sm leading-6 text-quest-muted">{item.notes}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => { setEditingId(item.id); setForm(toFormState(item)); setFormOpen(true); }} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">
                    <PencilLine className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(item)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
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
        title={editingId ? "Edit Revision Item" : "Add Revision Item"}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: String(value ?? "") }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void saveItem()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete revision item?"
        description={deleteTarget ? `This will remove "${deleteTarget.concept}" from the revision cave.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteRevisionItem(deleteTarget.id);
        }}
      />
    </div>
  );
}

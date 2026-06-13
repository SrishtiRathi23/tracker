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
import type { MockInterview, MockInterviewDraft } from "@/types/tracker";

const filterOptions = ["All", "Upcoming", "Completed"] as const;
const typeOptions: MockInterview["type"][] = ["DSA", "System Design", "Behavioral", "AI", "Mixed"];

const formSchema: FieldSchema[] = [
  { key: "date", label: "Date", type: "date" },
  { key: "type", label: "Type", type: "select", options: typeOptions.map((value) => ({ label: value, value })) },
  { key: "partnerPlatform", label: "Partner / Platform" },
  { key: "topicsCovered", label: "Topics Covered" },
  { key: "score", label: "Score", type: "number" },
  { key: "nextMockDate", label: "Next Mock Date", type: "date" },
  { key: "done", label: "Completed", type: "checkbox" },
  { key: "wentWell", label: "Went Well", type: "textarea" },
  { key: "bombed", label: "Bombed", type: "textarea" },
  { key: "fixByNextSession", label: "Fix By Next Session", type: "textarea" }
];

type FormState = {
  date: string;
  type: MockInterview["type"];
  partnerPlatform: string;
  topicsCovered: string;
  score: string;
  nextMockDate: string;
  done: boolean;
  wentWell: string;
  bombed: string;
  fixByNextSession: string;
};

const emptyForm = (): FormState => ({
  date: "",
  type: "DSA",
  partnerPlatform: "",
  topicsCovered: "",
  score: "0",
  nextMockDate: "",
  done: false,
  wentWell: "",
  bombed: "",
  fixByNextSession: ""
});

function toFormState(item?: MockInterview): FormState {
  return item
    ? {
        date: item.date,
        type: item.type,
        partnerPlatform: item.partnerPlatform ?? "",
        topicsCovered: item.topicsCovered.join(", "),
        score: String(item.score),
        nextMockDate: item.nextMockDate ?? "",
        done: item.done,
        wentWell: item.wentWell ?? "",
        bombed: item.bombed ?? "",
        fixByNextSession: item.fixByNextSession ?? ""
      }
    : emptyForm();
}

function toDraft(form: FormState): MockInterviewDraft {
  return {
    date: form.date,
    type: form.type,
    partnerPlatform: form.partnerPlatform.trim() || undefined,
    topicsCovered: form.topicsCovered
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    score: form.score ? Number(form.score) : 0,
    nextMockDate: form.nextMockDate || undefined,
    done: form.done,
    wentWell: form.wentWell.trim() || undefined,
    bombed: form.bombed.trim() || undefined,
    fixByNextSession: form.fixByNextSession.trim() || undefined
  };
}

export default function MockInterviewPage() {
  const mockInterviews = useTrackerStore((state) => state.mockInterviews);
  const addMockInterview = useTrackerStore((state) => state.addMockInterview);
  const updateMockInterviewItem = useTrackerStore((state) => state.updateMockInterviewItem);
  const deleteMockInterview = useTrackerStore((state) => state.deleteMockInterview);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof filterOptions)[number]>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<MockInterview | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return mockInterviews.filter((item) => {
      const currentStatus = item.done ? "Completed" : "Upcoming";
      const matchesFilter = statusFilter === "All" ? true : currentStatus === statusFilter;
      const haystack = [item.type, item.partnerPlatform, item.topicsCovered.join(" "), item.wentWell, item.bombed, item.fixByNextSession].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [mockInterviews, search, statusFilter]);

  const nextMock = mockInterviews.find((item) => !item.done);
  const avgScore = mockInterviews.length ? Math.round(mockInterviews.reduce((sum, item) => sum + item.score, 0) / mockInterviews.length) : 0;
  const completed = mockInterviews.filter((item) => item.done).length;

  const saveInterview = async () => {
    const draft = toDraft(form);
    if (!draft.date) {
      return;
    }

    if (editingId) {
      const current = mockInterviews.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateMockInterviewItem({
        ...current,
        ...draft,
        type: draft.type,
        score: draft.score ?? current.score,
        done: draft.done ?? current.done,
        topicsCovered: draft.topicsCovered ?? current.topicsCovered
      });
    } else {
      await addMockInterview(draft);
    }

    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Mock Interview Room"
        title="Capture what worked, what bombed, and what to fix next."
        description="Mock sessions now support full CRUD, notes, status filtering, and persistent next-session planning."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="messageSquareCode" label="Sessions Logged" value={`${mockInterviews.length}`} detail={`${completed} session${completed === 1 ? "" : "s"} are already marked done.`} accent="teal" />
        <StatCard iconName="activity" label="Average Score" value={`${avgScore}`} detail="A simple rollup of current mock scores across the tracker." accent="yellow" />
        <StatCard iconName="target" label="Next Mock" value={nextMock?.type ?? "None"} detail={nextMock?.date ? `Scheduled for ${nextMock.date}.` : "Add the next session to keep momentum visible."} accent="coral" />
      </div>

      <TrackerCrudPage
        title="Session Notes"
        description="Log what you practiced, how you scored, and what you want to fix before the next round."
        search={search}
        onSearch={setSearch}
        filterValue={statusFilter}
        filterOptions={[...filterOptions]}
        onFilterChange={(value) => setStatusFilter(value as (typeof filterOptions)[number])}
        hasItems={filteredItems.length > 0}
        emptyTitle="No matching sessions"
        emptyDescription="Try a different search or add a mock interview session."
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
            Add Session
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredItems}
            columns={[
              { key: "type", header: "Type", render: (item) => <div><p className="font-black">{item.type}</p><p className="text-xs text-quest-muted">{item.date}</p></div> },
              { key: "status", header: "Status", render: (item) => <StatusBadge value={item.done ? "Completed" : "Upcoming"} /> },
              { key: "score", header: "Score", render: (item) => item.score },
              { key: "next", header: "Next Mock", render: (item) => item.nextMockDate ?? "-" },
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
                    <h3 className="text-lg font-black text-quest-navy">{item.type}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.date}</p>
                  </div>
                  <StatusBadge value={item.done ? "Completed" : "Upcoming"} />
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                  <span>Score {item.score}</span>
                  {item.partnerPlatform ? <span>{item.partnerPlatform}</span> : null}
                </div>
                {item.fixByNextSession ? <p className="mt-3 text-sm leading-6 text-quest-muted">Fix next: {item.fixByNextSession}</p> : null}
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
        title={editingId ? "Edit Mock Interview" : "Add Mock Interview"}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value as never }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void saveInterview()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete mock session?"
        description={deleteTarget ? `This will remove the ${deleteTarget.type} session from ${deleteTarget.date}.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteMockInterview(deleteTarget.id);
        }}
      />
    </div>
  );
}

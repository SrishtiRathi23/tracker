"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  FolderOpen,
  Link2,
  Lock,
  PencilLine,
  Plus,
  Sparkles,
  Trash2
} from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Mascot } from "@/components/ui/mascot";
import { OpenLinkButton } from "@/components/ui/open-link-button";
import { SearchInput } from "@/components/ui/search-input";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { LearningTopic, LearningTopicDraft } from "@/types/tracker";

const tracks: LearningTopic["track"][] = [
  "Python Core",
  "Intermediate Python",
  "Data & AI Libraries",
  "AI Engineer Track",
  "Data Analyst Track",
  "ML Engineer Track"
];

const formSchema: FieldSchema[] = [
  { key: "track", label: "Track", type: "select", options: tracks.map((value) => ({ label: value, value })) },
  { key: "topic", label: "Topic" },
  { key: "subtopics", label: "Subtopics", type: "textarea" },
  { key: "resource", label: "Resource / Keyword" },
  { key: "link", label: "Reference Link" },
  { key: "confidence", label: "Confidence (1-5)", type: "number" },
  { key: "status", label: "Status", type: "select", options: ["Planned", "In Progress", "Completed"].map((value) => ({ label: value, value })) },
  { key: "notes", label: "Notes", type: "textarea" }
];

const trackMeta: Record<
  LearningTopic["track"],
  {
    icon: React.ReactNode;
    tint: string;
    lineTint: string;
  }
> = {
  "Python Core": {
    icon: <Code2 className="h-5 w-5" />,
    tint: "bg-[#F2EEFF] text-[#7C67F8] border-[#B7A8FF]",
    lineTint: "bg-[#59C98C]"
  },
  "Intermediate Python": {
    icon: <Link2 className="h-5 w-5" />,
    tint: "bg-white text-quest-muted border-quest-stroke",
    lineTint: "bg-[#59C98C]"
  },
  "Data & AI Libraries": {
    icon: <BarChart3 className="h-5 w-5" />,
    tint: "bg-white text-quest-muted border-quest-stroke",
    lineTint: "bg-[#59C98C]"
  },
  "AI Engineer Track": {
    icon: <Bot className="h-5 w-5" />,
    tint: "bg-white text-quest-muted border-quest-stroke",
    lineTint: "bg-[#7C67F8]"
  },
  "Data Analyst Track": {
    icon: <BriefcaseBusiness className="h-5 w-5" />,
    tint: "bg-white text-quest-muted border-quest-stroke",
    lineTint: "bg-[#7C67F8]"
  },
  "ML Engineer Track": {
    icon: <BrainCircuit className="h-5 w-5" />,
    tint: "bg-white text-quest-muted border-quest-stroke",
    lineTint: "bg-[#7C67F8]"
  }
};

type FormState = Record<string, string>;

const emptyForm = (): FormState => ({
  track: "Python Core",
  topic: "",
  subtopics: "",
  resource: "",
  link: "",
  confidence: "3",
  status: "Planned",
  notes: ""
});

function toFormState(item?: LearningTopic): FormState {
  return item
    ? {
        track: item.track,
        topic: item.topic,
        subtopics: item.subtopics ?? "",
        resource: item.resource ?? "",
        link: item.link ?? "",
        confidence: String(item.confidence ?? 3),
        status: item.status,
        notes: item.notes ?? ""
      }
    : emptyForm();
}

function toDraft(form: FormState): LearningTopicDraft {
  return {
    track: form.track as LearningTopic["track"],
    topic: form.topic.trim(),
    subtopics: form.subtopics.trim() || undefined,
    resource: form.resource.trim() || undefined,
    link: form.link.trim() || undefined,
    confidence: form.confidence ? Number(form.confidence) : undefined,
    status: form.status as LearningTopic["status"],
    notes: form.notes.trim() || undefined
  };
}

function getStageStyle(status: LearningTopic["status"]) {
  if (status === "Completed") {
    return {
      card: "border-[#B7EBCB] shadow-[0_16px_32px_rgba(89,201,140,0.08)]",
      badge: "bg-[#E9FAF0] text-[#2F9D65]",
      dot: "bg-[#59C98C] border-[#59C98C]",
      line: "bg-[#59C98C]"
    };
  }

  if (status === "In Progress") {
    return {
      card: "border-[#A78BFA] shadow-[0_18px_40px_rgba(124,103,248,0.12)]",
      badge: "bg-[#F2EEFF] text-[#7C67F8]",
      dot: "bg-white border-[#7C67F8]",
      line: "bg-[#B9AFEF]"
    };
  }

  return {
    card: "border-quest-stroke shadow-none",
    badge: "bg-slate-100 text-quest-muted",
    dot: "bg-white border-quest-stroke",
    line: "bg-[#D7DDEB]"
  };
}

function getTopicIcon(index: number) {
  const icons = [
    <Code2 key="code" className="h-7 w-7" />,
    <BarChart3 key="bars" className="h-7 w-7" />,
    <BrainCircuit key="brain" className="h-7 w-7" />,
    <Sparkles key="spark" className="h-7 w-7" />,
    <FolderOpen key="folder" className="h-7 w-7" />,
    <Bot key="bot" className="h-7 w-7" />
  ];

  return icons[index % icons.length];
}

export default function LearningPage() {
  const learningTopics = useTrackerStore((state) => state.learningTopics);
  const addLearningTopic = useTrackerStore((state) => state.addLearningTopic);
  const updateLearningTopicItem = useTrackerStore((state) => state.updateLearningTopicItem);
  const deleteLearningTopic = useTrackerStore((state) => state.deleteLearningTopic);

  const [search, setSearch] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<LearningTopic["track"]>("Python Core");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<LearningTopic | null>(null);

  const selectedTrackTopics = useMemo(
    () => learningTopics.filter((item) => item.track === selectedTrack),
    [learningTopics, selectedTrack]
  );

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return selectedTrackTopics.filter((item) => {
      const haystack = [item.track, item.topic, item.subtopics, item.resource, item.notes].filter(Boolean).join(" ").toLowerCase();
      return query ? haystack.includes(query) : true;
    });
  }, [search, selectedTrackTopics]);

  const completedTopics = learningTopics.filter((topic) => topic.status === "Completed").length;
  const overallProgress = learningTopics.length ? Math.round((completedTopics / learningTopics.length) * 100) : 0;
  const selectedCompleted = selectedTrackTopics.filter((item) => item.status === "Completed").length;
  const selectedInProgress = selectedTrackTopics.filter((item) => item.status === "In Progress").length;
  const selectedProgress = selectedTrackTopics.length ? Math.round((selectedCompleted / selectedTrackTopics.length) * 100) : 0;
  const orderedRoadmap = [...selectedTrackTopics].sort((a, b) => {
    if (a.status === b.status) {
      return a.topic.localeCompare(b.topic);
    }

    if (a.status === "Completed") return -1;
    if (b.status === "Completed") return 1;
    if (a.status === "In Progress") return -1;
    if (b.status === "In Progress") return 1;
    return 0;
  });

  const saveTopic = async () => {
    const draft = toDraft(form);
    if (!draft.topic) {
      return;
    }

    if (editingId) {
      const current = learningTopics.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateLearningTopicItem({
        ...current,
        ...draft,
        track: draft.track,
        status: draft.status ?? current.status
      });
    } else {
      await addLearningTopic(draft);
    }

    setSelectedTrack(draft.track);
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm());
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyForm(),
      track: selectedTrack
    });
    setFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <GlassPanel className="relative overflow-hidden px-6 py-8 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(139,92,246,0.08),transparent_28%),radial-gradient(circle_at_85%_25%,rgba(16,189,180,0.08),transparent_24%),radial-gradient(circle_at_82%_75%,rgba(255,200,61,0.08),transparent_18%)]" />
        <div className="relative flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0">
            <h1 className="text-4xl font-black tracking-tight text-quest-navy sm:text-5xl">
              Learning <span className="bg-gradient-to-r from-[#6B5DFF] to-[#9A7CFF] bg-clip-text text-transparent">Map</span>
              <Sparkles className="ml-3 inline h-9 w-9 text-quest-yellow align-middle" />
            </h1>
            <p className="mt-4 text-lg text-quest-muted">Your adventure in Python & AI</p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4 rounded-[28px] border border-white/80 bg-white/88 px-5 py-4 shadow-sm">
              <div className="grid h-24 w-24 place-items-center rounded-full bg-[conic-gradient(#7C67F8_0deg,var(--progress-angle),#ECE8FF_var(--progress-angle),#ECE8FF_360deg)]" style={{ ["--progress-angle" as string]: `${Math.max(0, Math.min(360, (overallProgress / 100) * 360))}deg` }}>
                <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-2xl font-black text-quest-navy">
                  {overallProgress}%
                </div>
              </div>
              <div>
                <p className="text-lg font-black text-quest-navy">Overall Progress</p>
                <p className="mt-2 max-w-[180px] text-sm leading-6 text-quest-muted">Keep going! You&apos;re doing great.</p>
              </div>
            </div>

            <div className="relative flex min-h-[150px] items-center justify-center">
              <div className="absolute right-6 top-2 h-3 w-3 rounded-full bg-white/85" />
              <div className="absolute left-2 bottom-4 h-2.5 w-2.5 rounded-full bg-white/85" />
              <div className="scale-[0.92] sm:scale-100">
                <Mascot size="lg" />
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        {tracks.map((track) => {
          const active = selectedTrack === track;
          return (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`flex items-center gap-3 rounded-[20px] border px-4 py-4 text-left transition ${
                active
                  ? "border-[#B7A8FF] bg-[#F5F1FF] text-[#7C67F8] shadow-[0_12px_26px_rgba(124,103,248,0.10)]"
                  : "border-quest-stroke bg-white/85 text-quest-muted hover:border-[#C9BEFF] hover:text-quest-navy"
              }`}
            >
              <span className={`grid h-10 w-10 place-items-center rounded-2xl border ${active ? "border-[#D8D0FF] bg-white text-[#7C67F8]" : "border-quest-stroke bg-slate-50"}`}>
                {trackMeta[track].icon}
              </span>
              <span className="text-sm font-bold leading-5">{track}</span>
            </button>
          );
        })}
      </div>

      <GlassPanel className="p-6">
        {orderedRoadmap.length > 0 ? (
          <>
            <div className="overflow-x-auto pb-2">
              <div className="flex min-w-max items-stretch gap-6">
                {orderedRoadmap.map((item, index) => {
                  const stage = getStageStyle(item.status);
                  const nextExists = index < orderedRoadmap.length - 1;
                  return (
                    <div key={item.id} className="flex items-center gap-6">
                      <div className={`relative w-[190px] rounded-[26px] border bg-white/92 p-5 text-center ${stage.card}`}>
                        <div className={`absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-full text-white ${item.status === "Completed" ? "bg-[#59C98C]" : "bg-white"} border ${item.status === "Completed" ? "border-[#59C98C]" : item.status === "In Progress" ? "border-[#7C67F8]" : "border-quest-stroke"}`}>
                          {item.status === "Completed" ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : item.status === "Planned" ? (
                            <Lock className="h-4 w-4 text-quest-muted" />
                          ) : (
                            <div className="h-2.5 w-2.5 rounded-full bg-[#7C67F8]" />
                          )}
                        </div>
                        <p className="text-2xl font-black text-quest-navy">{index + 1}</p>
                        <div className={`mx-auto mt-4 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br ${item.status === "Completed" ? "from-[#EAF9F0] to-white text-[#59C98C]" : item.status === "In Progress" ? "from-[#F2EEFF] to-white text-[#7C67F8]" : "from-slate-100 to-white text-quest-muted"}`}>
                          {getTopicIcon(index)}
                        </div>
                        <h3 className="mt-5 text-[1.1rem] font-black leading-7 text-quest-navy">{item.topic}</h3>
                        <p className="mt-2 text-sm leading-6 text-quest-muted">
                          {item.subtopics ? item.subtopics.split(",").slice(0, 2).join(" • ") : item.resource ?? "Keep building this concept step by step."}
                        </p>
                        <div className={`mt-5 inline-flex rounded-full px-4 py-2 text-sm font-bold ${stage.badge}`}>
                          {item.status === "Completed" ? "Completed" : item.status === "In Progress" ? "In Progress" : "Locked"}
                        </div>
                      </div>
                      {nextExists ? (
                        <div className={`h-[2px] w-12 ${stage.line} ${item.status === "In Progress" ? "border-t-2 border-dashed border-[#B9AFEF] bg-transparent" : ""}`} />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 rounded-[24px] border border-quest-stroke bg-white/80 px-5 py-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <p className="text-sm font-bold text-quest-navy">{selectedTrack} Progress</p>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-black text-[#7C67F8]">{selectedProgress}%</span>
                  <span className="text-sm font-semibold text-quest-muted">
                    {selectedCompleted} / {selectedTrackTopics.length} completed
                  </span>
                </div>
              </div>
              <div className="mt-4 h-3 rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] via-[#7C67F8] to-[#8B5CF6]" style={{ width: `${selectedProgress}%` }} />
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-[24px] border border-dashed border-quest-stroke bg-white/65 px-6 py-14 text-center">
            <h3 className="text-xl font-black text-quest-navy">No roadmap cards in this track yet</h3>
            <p className="mt-2 text-sm leading-6 text-quest-muted">Add your first topic in {selectedTrack} to start building the visual learning path.</p>
            <button type="button" onClick={openCreate} className="mt-5 inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
              <Plus className="h-4 w-4" />
              Add Topic
            </button>
          </div>
        )}
      </GlassPanel>

      <SectionCard
        title={`${selectedTrack} Topic List`}
        description="Edit, refine, and search the current learning track without leaving the roadmap view."
        action={
          <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
            <Plus className="h-4 w-4" />
            Add Topic
          </button>
        }
      >
        <div className="mb-5">
          <SearchInput value={search} onChange={setSearch} placeholder={`Search ${selectedTrack.toLowerCase()}`} />
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredItems.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/85 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-black text-quest-navy">{item.topic}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.resource ?? selectedTrack}</p>
                  </div>
                  <StatusBadge value={item.status} />
                </div>
                {item.subtopics ? <p className="mt-4 text-sm leading-6 text-quest-muted">{item.subtopics}</p> : null}
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                  <span>Confidence {item.confidence ?? 0}/5</span>
                  {item.notes ? <span>{item.notes}</span> : null}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <OpenLinkButton href={item.link} label={item.topic} />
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
          </div>
        ) : (
          <div className="rounded-[24px] border border-dashed border-quest-stroke bg-white/65 px-6 py-12 text-center">
            <h3 className="text-lg font-black text-quest-navy">No matching topics</h3>
            <p className="mt-2 text-sm leading-6 text-quest-muted">Try a different search or add a new topic to {selectedTrack}.</p>
          </div>
        )}
      </SectionCard>

      <TrackerFormModal
        open={formOpen}
        title={editingId ? "Edit Learning Topic" : "Add Learning Topic"}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: String(value ?? "") }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void saveTopic()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete learning topic?"
        description={deleteTarget ? `This will remove "${deleteTarget.topic}" from ${deleteTarget.track}.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteLearningTopic(deleteTarget.id);
        }}
      />
    </div>
  );
}

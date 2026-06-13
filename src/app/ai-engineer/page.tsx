"use client";

import { useMemo, useState } from "react";
import { PencilLine, Plus, Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { TrackerCardGrid } from "@/components/ui/tracker-card-grid";
import { TrackerCrudPage } from "@/components/ui/tracker-crud-page";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { TrackerTable } from "@/components/ui/tracker-table";
import { useTrackerStore } from "@/store/useTrackerStore";
import type {
  AIRoadmapTopic,
  AIRoadmapTopicDraft,
  DailyLog,
  DailyLogDraft,
  OfferFrameworkEntry,
  OfferFrameworkEntryDraft,
  PhaseOverviewItem,
  PhaseOverviewItemDraft,
  WeeklyReviewItem,
  WeeklyReviewItemDraft
} from "@/types/tracker";

const roadmapSchema: FieldSchema[] = [
  { key: "phase", label: "Phase" },
  { key: "month", label: "Month" },
  { key: "section", label: "Section" },
  { key: "topic", label: "Topic" },
  { key: "keySubtopics", label: "Key Subtopics", type: "textarea" },
  { key: "status", label: "Status", type: "select", options: ["Not Started", "In Progress", "Completed"].map((value) => ({ label: value, value })) },
  { key: "confidence", label: "Confidence", type: "number" },
  { key: "proofOfLearning", label: "Proof Of Learning" },
  { key: "dateDone", label: "Date Done", type: "date" },
  { key: "notes", label: "Notes", type: "textarea" }
];

const dailySchema: FieldSchema[] = [
  { key: "date", label: "Date", type: "date" },
  { key: "day", label: "Day" },
  { key: "phase", label: "Phase" },
  { key: "topicTask", label: "Topic / Task" },
  { key: "resource", label: "Resource" },
  { key: "hours", label: "Hours", type: "number" },
  { key: "streak", label: "Streak", type: "number" },
  { key: "codeWritten", label: "Code Written", type: "checkbox" },
  { key: "understood", label: "Understood", type: "checkbox" },
  { key: "confusedAbout", label: "Confused About", type: "textarea" },
  { key: "fixedBy", label: "Fixed By", type: "textarea" },
  { key: "tomorrowTopTask", label: "Tomorrow Top Task", type: "textarea" }
];

const reviewSchema: FieldSchema[] = [
  { key: "week", label: "Week" },
  { key: "weekOf", label: "Week Of", type: "date" },
  { key: "phase", label: "Phase" },
  { key: "hoursStudied", label: "Hours Studied", type: "number" },
  { key: "dsaSolved", label: "DSA Solved", type: "number" },
  { key: "topicsDone", label: "Topics Done", type: "number" },
  { key: "whatIBuilt", label: "What I Built", type: "textarea" },
  { key: "biggestWin", label: "Biggest Win", type: "textarea" },
  { key: "biggestBlocker", label: "Biggest Blocker", type: "textarea" },
  { key: "fixPlan", label: "Fix Plan", type: "textarea" }
];

const phaseSchema: FieldSchema[] = [
  { key: "phase", label: "Phase" },
  { key: "period", label: "Period" },
  { key: "duration", label: "Duration" },
  { key: "focus", label: "Focus", type: "textarea" },
  { key: "keyDeliverable", label: "Key Deliverable", type: "textarea" },
  { key: "status", label: "Status", type: "select", options: ["Planned", "In Progress", "Completed"].map((value) => ({ label: value, value })) },
  { key: "percentDone", label: "Percent Done", type: "number" },
  { key: "notes", label: "Notes", type: "textarea" }
];

const offerSchema: FieldSchema[] = [
  { key: "area", label: "Area", type: "select", options: ["Target Market", "Positioning", "Proof of Work", "LinkedIn Material", "Cold Email Material", "Notes"].map((value) => ({ label: value, value })) },
  { key: "content", label: "Content", type: "textarea" }
];

const emptyRoadmapForm = () => ({ phase: "", month: "", section: "", topic: "", keySubtopics: "", status: "Not Started", confidence: "0", proofOfLearning: "", dateDone: "", notes: "" });
const emptyDailyForm = () => ({ date: "", day: "", phase: "", topicTask: "", resource: "", hours: "", streak: "", codeWritten: false, understood: false, confusedAbout: "", fixedBy: "", tomorrowTopTask: "" });
const emptyReviewForm = () => ({ week: "", weekOf: "", phase: "", hoursStudied: "", dsaSolved: "", topicsDone: "", whatIBuilt: "", biggestWin: "", biggestBlocker: "", fixPlan: "" });
const emptyPhaseForm = () => ({ phase: "", period: "", duration: "", focus: "", keyDeliverable: "", status: "Planned", percentDone: "0", notes: "" });
const emptyOfferForm = () => ({ area: "Target Market", content: "" });

export default function AIEngineerPage() {
  const aiRoadmap = useTrackerStore((state) => state.aiRoadmap);
  const dailyLogs = useTrackerStore((state) => state.dailyLogs);
  const weeklyReviews = useTrackerStore((state) => state.weeklyReviews);
  const phaseOverview = useTrackerStore((state) => state.phaseOverview);
  const offerFramework = useTrackerStore((state) => state.offerFramework);
  const networkingContacts = useTrackerStore((state) => state.networkingContacts);
  const applications = useTrackerStore((state) => state.applications);
  const settings = useTrackerStore((state) => state.settings);
  const addRoadmapTopic = useTrackerStore((state) => state.addRoadmapTopic);
  const updateRoadmapTopicItem = useTrackerStore((state) => state.updateRoadmapTopicItem);
  const deleteRoadmapTopic = useTrackerStore((state) => state.deleteRoadmapTopic);
  const addDailyLog = useTrackerStore((state) => state.addDailyLog);
  const updateDailyLogItem = useTrackerStore((state) => state.updateDailyLogItem);
  const deleteDailyLog = useTrackerStore((state) => state.deleteDailyLog);
  const addWeeklyReviewItem = useTrackerStore((state) => state.addWeeklyReviewItem);
  const updateWeeklyReviewItem = useTrackerStore((state) => state.updateWeeklyReviewItem);
  const deleteWeeklyReviewItem = useTrackerStore((state) => state.deleteWeeklyReviewItem);
  const addPhaseOverviewItem = useTrackerStore((state) => state.addPhaseOverviewItem);
  const updatePhaseOverviewRecord = useTrackerStore((state) => state.updatePhaseOverviewRecord);
  const deletePhaseOverviewItem = useTrackerStore((state) => state.deletePhaseOverviewItem);
  const addOfferFrameworkEntry = useTrackerStore((state) => state.addOfferFrameworkEntry);
  const updateOfferFrameworkItem = useTrackerStore((state) => state.updateOfferFrameworkItem);
  const deleteOfferFrameworkEntry = useTrackerStore((state) => state.deleteOfferFrameworkEntry);

  const [roadmapSearch, setRoadmapSearch] = useState("");
  const [roadmapStatus, setRoadmapStatus] = useState("All");
  const [dailySearch, setDailySearch] = useState("");
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [dailyOpen, setDailyOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [phaseOpen, setPhaseOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [roadmapForm, setRoadmapForm] = useState<Record<string, unknown>>(emptyRoadmapForm);
  const [dailyForm, setDailyForm] = useState<Record<string, unknown>>(emptyDailyForm);
  const [reviewForm, setReviewForm] = useState<Record<string, unknown>>(emptyReviewForm);
  const [phaseForm, setPhaseForm] = useState<Record<string, unknown>>(emptyPhaseForm);
  const [offerForm, setOfferForm] = useState<Record<string, unknown>>(emptyOfferForm);
  const [deleteTarget, setDeleteTarget] = useState<{ kind: "roadmap" | "daily" | "review" | "phase" | "offer"; id: string; label: string } | null>(null);
  const [editing, setEditing] = useState<{ kind: "roadmap" | "daily" | "review" | "phase" | "offer"; id: string } | null>(null);

  const completedRoadmap = aiRoadmap.filter((item) => item.status === "Completed").length;
  const latestDailyLog = dailyLogs.at(-1);

  const filteredRoadmap = useMemo(() => {
    const query = roadmapSearch.trim().toLowerCase();
    return aiRoadmap.filter((item) => {
      const matchesStatus = roadmapStatus === "All" ? true : item.status === roadmapStatus;
      const haystack = [item.phase, item.month, item.section, item.topic, item.keySubtopics, item.notes].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesStatus && matchesSearch;
    });
  }, [aiRoadmap, roadmapSearch, roadmapStatus]);

  const filteredDaily = useMemo(() => {
    const query = dailySearch.trim().toLowerCase();
    return dailyLogs.filter((item) => {
      const haystack = [item.date, item.day, item.phase, item.topicTask, item.resource, item.tomorrowTopTask].filter(Boolean).join(" ").toLowerCase();
      return query ? haystack.includes(query) : true;
    });
  }, [dailyLogs, dailySearch]);

  const saveRoadmap = async () => {
    const draft: AIRoadmapTopicDraft = {
      phase: String(roadmapForm.phase ?? "").trim(),
      month: String(roadmapForm.month ?? "").trim(),
      section: String(roadmapForm.section ?? "").trim(),
      topic: String(roadmapForm.topic ?? "").trim(),
      keySubtopics: String(roadmapForm.keySubtopics ?? "").trim(),
      status: roadmapForm.status as AIRoadmapTopic["status"],
      confidence: roadmapForm.confidence ? Number(roadmapForm.confidence) : 0,
      proofOfLearning: String(roadmapForm.proofOfLearning ?? "").trim() || undefined,
      dateDone: String(roadmapForm.dateDone ?? "") || undefined,
      notes: String(roadmapForm.notes ?? "").trim() || undefined
    };
    if (!draft.topic || !draft.phase) {
      return;
    }
    if (editing?.kind === "roadmap") {
      const current = aiRoadmap.find((item) => item.id === editing.id);
      if (!current) return;
      await updateRoadmapTopicItem({ ...current, ...draft, status: draft.status ?? current.status, confidence: draft.confidence ?? current.confidence });
    } else {
      await addRoadmapTopic(draft);
    }
    setRoadmapOpen(false);
    setEditing(null);
    setRoadmapForm(emptyRoadmapForm());
  };

  const saveDaily = async () => {
    const draft: DailyLogDraft = {
      date: String(dailyForm.date ?? ""),
      day: String(dailyForm.day ?? "").trim(),
      phase: String(dailyForm.phase ?? "").trim() || undefined,
      topicTask: String(dailyForm.topicTask ?? "").trim(),
      resource: String(dailyForm.resource ?? "").trim() || undefined,
      hours: dailyForm.hours ? Number(dailyForm.hours) : undefined,
      streak: dailyForm.streak ? Number(dailyForm.streak) : undefined,
      codeWritten: Boolean(dailyForm.codeWritten),
      understood: Boolean(dailyForm.understood),
      confusedAbout: String(dailyForm.confusedAbout ?? "").trim() || undefined,
      fixedBy: String(dailyForm.fixedBy ?? "").trim() || undefined,
      tomorrowTopTask: String(dailyForm.tomorrowTopTask ?? "").trim() || undefined
    };
    if (!draft.date || !draft.topicTask) {
      return;
    }
    if (editing?.kind === "daily") {
      const current = dailyLogs.find((item) => item.id === editing.id);
      if (!current) return;
      await updateDailyLogItem({ ...current, ...draft });
    } else {
      await addDailyLog(draft);
    }
    setDailyOpen(false);
    setEditing(null);
    setDailyForm(emptyDailyForm());
  };

  const saveReview = async () => {
    const draft: WeeklyReviewItemDraft = {
      week: String(reviewForm.week ?? "").trim(),
      weekOf: String(reviewForm.weekOf ?? "") || undefined,
      phase: String(reviewForm.phase ?? "").trim() || undefined,
      hoursStudied: reviewForm.hoursStudied ? Number(reviewForm.hoursStudied) : undefined,
      dsaSolved: reviewForm.dsaSolved ? Number(reviewForm.dsaSolved) : undefined,
      topicsDone: reviewForm.topicsDone ? Number(reviewForm.topicsDone) : undefined,
      whatIBuilt: String(reviewForm.whatIBuilt ?? "").trim() || undefined,
      biggestWin: String(reviewForm.biggestWin ?? "").trim() || undefined,
      biggestBlocker: String(reviewForm.biggestBlocker ?? "").trim() || undefined,
      fixPlan: String(reviewForm.fixPlan ?? "").trim() || undefined
    };
    if (!draft.week) return;
    if (editing?.kind === "review") {
      const current = weeklyReviews.find((item) => item.id === editing.id);
      if (!current) return;
      await updateWeeklyReviewItem({ ...current, ...draft });
    } else {
      await addWeeklyReviewItem(draft);
    }
    setReviewOpen(false);
    setEditing(null);
    setReviewForm(emptyReviewForm());
  };

  const savePhase = async () => {
    const draft: PhaseOverviewItemDraft = {
      phase: String(phaseForm.phase ?? "").trim(),
      period: String(phaseForm.period ?? "").trim(),
      duration: String(phaseForm.duration ?? "").trim(),
      focus: String(phaseForm.focus ?? "").trim(),
      keyDeliverable: String(phaseForm.keyDeliverable ?? "").trim(),
      status: phaseForm.status as PhaseOverviewItem["status"],
      percentDone: phaseForm.percentDone ? Number(phaseForm.percentDone) : 0,
      notes: String(phaseForm.notes ?? "").trim() || undefined
    };
    if (!draft.phase || !draft.focus) return;
    if (editing?.kind === "phase") {
      const current = phaseOverview.find((item) => item.id === editing.id);
      if (!current) return;
      await updatePhaseOverviewRecord({ ...current, ...draft, status: draft.status ?? current.status, percentDone: draft.percentDone ?? current.percentDone });
    } else {
      await addPhaseOverviewItem(draft);
    }
    setPhaseOpen(false);
    setEditing(null);
    setPhaseForm(emptyPhaseForm());
  };

  const saveOffer = async () => {
    const draft: OfferFrameworkEntryDraft = {
      area: offerForm.area as OfferFrameworkEntry["area"],
      content: String(offerForm.content ?? "").trim()
    };
    if (!draft.content) return;
    if (editing?.kind === "offer") {
      const current = offerFramework.find((item) => item.id === editing.id);
      if (!current) return;
      await updateOfferFrameworkItem({ ...current, ...draft });
    } else {
      await addOfferFrameworkEntry(draft);
    }
    setOfferOpen(false);
    setEditing(null);
    setOfferForm(emptyOfferForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI Engineer Quest"
        title="Keep the master roadmap strong without letting it turn noisy."
        description="This page now works like the workbook control center: roadmap, daily logs, weekly reviews, offer framework, and phase planning all have live CRUD flows."
      />

      <div className="grid gap-4 lg:grid-cols-4">
        <StatCard iconName="rocket" label="Roadmap Topics" value={`${aiRoadmap.length}`} detail={`${completedRoadmap} topics are already complete in the current tracker data.`} accent="teal" />
        <StatCard iconName="calendarDays" label="Daily Logs" value={`${dailyLogs.length}`} detail={latestDailyLog ? `Latest reflection: ${latestDailyLog.date}` : "Add daily reflections to keep the quest grounded."} accent="yellow" />
        <StatCard iconName="folderTree" label="Weekly Reviews" value={`${weeklyReviews.length}`} detail={`${phaseOverview.length} phase planning records are also tracked here.`} accent="coral" />
        <StatCard iconName="sparkles" label="Career Links" value={`${applications.length + networkingContacts.length}`} detail={settings.minimumMode ? "Minimum mode is currently on." : "Minimum mode is currently off."} accent="green" />
      </div>

      <TrackerCrudPage
        title="Roadmap"
        description="Search the imported 54-topic roadmap, update progress, and keep proof-of-learning notes next to each topic."
        search={roadmapSearch}
        onSearch={setRoadmapSearch}
        filterValue={roadmapStatus}
        filterOptions={["All", "Not Started", "In Progress", "Completed"]}
        onFilterChange={setRoadmapStatus}
        hasItems={filteredRoadmap.length > 0}
        emptyTitle="No matching roadmap topics"
        emptyDescription="Try a different search or add a roadmap topic."
        action={<button type="button" onClick={() => { setEditing(null); setRoadmapForm(emptyRoadmapForm()); setRoadmapOpen(true); }} className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white"><Plus className="h-4 w-4" />Add Roadmap Topic</button>}
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredRoadmap}
            columns={[
              { key: "topic", header: "Topic", render: (item) => <div><p className="font-black">{item.topic}</p><p className="text-xs text-quest-muted">{item.phase} • {item.month} • {item.section}</p></div> },
              { key: "status", header: "Status", render: (item) => <StatusBadge value={item.status} /> },
              { key: "confidence", header: "Confidence", render: (item) => `${item.confidence}` },
              {
                key: "actions",
                header: "Actions",
                render: (item) => (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => { setEditing({ kind: "roadmap", id: item.id }); setRoadmapForm({ ...item }); setRoadmapOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget({ kind: "roadmap", id: item.id, label: item.topic })} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                  </div>
                )
              }
            ]}
          />
        </div>

        <div className="xl:hidden">
          <TrackerCardGrid>
            {filteredRoadmap.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black text-quest-navy">{item.topic}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.phase} • {item.month}</p>
                  </div>
                  <StatusBadge value={item.status} />
                </div>
                <p className="mt-3 text-sm leading-6 text-quest-muted">{item.keySubtopics}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => { setEditing({ kind: "roadmap", id: item.id }); setRoadmapForm({ ...item }); setRoadmapOpen(true); }} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy"><PencilLine className="h-4 w-4" />Edit</button>
                  <button type="button" onClick={() => setDeleteTarget({ kind: "roadmap", id: item.id, label: item.topic })} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral"><Trash2 className="h-4 w-4" />Delete</button>
                </div>
              </div>
            ))}
          </TrackerCardGrid>
        </div>
      </TrackerCrudPage>

      <div className="grid gap-6 xl:grid-cols-2">
        <TrackerCrudPage
          title="Daily Logs"
          description="Capture what you studied, where you got stuck, and what tomorrow should focus on."
          search={dailySearch}
          onSearch={setDailySearch}
          hasItems={filteredDaily.length > 0}
          emptyTitle="No daily logs yet"
          emptyDescription="Add a daily reflection to start the log."
          action={<button type="button" onClick={() => { setEditing(null); setDailyForm(emptyDailyForm()); setDailyOpen(true); }} className="inline-flex items-center gap-2 rounded-full bg-quest-navy px-4 py-2 font-bold text-white"><Plus className="h-4 w-4" />Add Daily Log</button>}
        >
          <div className="space-y-3">
            {filteredDaily.slice(0, 8).map((item) => (
              <div key={item.id} className="rounded-[20px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-quest-navy">{item.topicTask}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.date} {item.phase ? `• ${item.phase}` : ""}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setEditing({ kind: "daily", id: item.id }); setDailyForm({ ...item }); setDailyOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget({ kind: "daily", id: item.id, label: item.topicTask })} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                  </div>
                </div>
                {item.tomorrowTopTask ? <p className="mt-3 text-sm leading-6 text-quest-muted">Tomorrow: {item.tomorrowTopTask}</p> : null}
              </div>
            ))}
          </div>
        </TrackerCrudPage>

        <SectionCard title="Weekly Reviews" description="Summarize what you built, what blocked you, and how the next week should change." action={<button type="button" onClick={() => { setEditing(null); setReviewForm(emptyReviewForm()); setReviewOpen(true); }} className="rounded-full bg-quest-teal px-4 py-2 font-bold text-white">Add Weekly Review</button>}>
          <div className="space-y-3">
            {weeklyReviews.length === 0 ? <p className="text-sm text-quest-muted">No reviews yet.</p> : weeklyReviews.map((item) => (
              <div key={item.id} className="rounded-[20px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-quest-navy">{item.week}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.weekOf ?? "No date"} {item.phase ? `• ${item.phase}` : ""}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setEditing({ kind: "review", id: item.id }); setReviewForm({ ...item }); setReviewOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget({ kind: "review", id: item.id, label: item.week })} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                  </div>
                </div>
                {item.biggestWin ? <p className="mt-3 text-sm leading-6 text-quest-muted">Win: {item.biggestWin}</p> : null}
                {item.fixPlan ? <p className="mt-2 text-sm leading-6 text-quest-muted">Fix plan: {item.fixPlan}</p> : null}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Phase Overview" description="Keep the high-level AI journey visible with deliverables and percent complete." action={<button type="button" onClick={() => { setEditing(null); setPhaseForm(emptyPhaseForm()); setPhaseOpen(true); }} className="rounded-full bg-quest-yellow px-4 py-2 font-bold text-quest-navy">Add Phase</button>}>
          <TrackerCardGrid>
            {phaseOverview.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black text-quest-navy">{item.phase}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.period} • {item.duration}</p>
                  </div>
                  <StatusBadge value={item.status} />
                </div>
                <p className="mt-3 text-sm leading-6 text-quest-muted">{item.focus}</p>
                <p className="mt-2 text-sm leading-6 text-quest-muted">Deliverable: {item.keyDeliverable}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => { setEditing({ kind: "phase", id: item.id }); setPhaseForm({ ...item }); setPhaseOpen(true); }} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy"><PencilLine className="h-4 w-4" />Edit</button>
                  <button type="button" onClick={() => setDeleteTarget({ kind: "phase", id: item.id, label: item.phase })} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral"><Trash2 className="h-4 w-4" />Delete</button>
                </div>
              </div>
            ))}
          </TrackerCardGrid>
        </SectionCard>

        <SectionCard title="Offer Framework" description="Capture positioning, proof of work, and outreach material straight from the AI engineer workbook." action={<button type="button" onClick={() => { setEditing(null); setOfferForm(emptyOfferForm()); setOfferOpen(true); }} className="rounded-full bg-quest-coral px-4 py-2 font-bold text-white">Add Offer Note</button>}>
          <div className="space-y-3">
            {offerFramework.map((item) => (
              <div key={item.id} className="rounded-[20px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-quest-navy">{item.area}</h3>
                    <p className="mt-2 text-sm leading-6 text-quest-muted">{item.content}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setEditing({ kind: "offer", id: item.id }); setOfferForm({ ...item }); setOfferOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget({ kind: "offer", id: item.id, label: item.area })} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <TrackerFormModal open={roadmapOpen} title={editing?.kind === "roadmap" ? "Edit Roadmap Topic" : "Add Roadmap Topic"} schema={roadmapSchema} values={roadmapForm} onChange={(key, value) => setRoadmapForm((current) => ({ ...current, [key]: value }))} onClose={() => setRoadmapOpen(false)} onSubmit={() => void saveRoadmap()} />
      <TrackerFormModal open={dailyOpen} title={editing?.kind === "daily" ? "Edit Daily Log" : "Add Daily Log"} schema={dailySchema} values={dailyForm} onChange={(key, value) => setDailyForm((current) => ({ ...current, [key]: value }))} onClose={() => setDailyOpen(false)} onSubmit={() => void saveDaily()} />
      <TrackerFormModal open={reviewOpen} title={editing?.kind === "review" ? "Edit Weekly Review" : "Add Weekly Review"} schema={reviewSchema} values={reviewForm} onChange={(key, value) => setReviewForm((current) => ({ ...current, [key]: value }))} onClose={() => setReviewOpen(false)} onSubmit={() => void saveReview()} />
      <TrackerFormModal open={phaseOpen} title={editing?.kind === "phase" ? "Edit Phase Overview" : "Add Phase Overview"} schema={phaseSchema} values={phaseForm} onChange={(key, value) => setPhaseForm((current) => ({ ...current, [key]: value }))} onClose={() => setPhaseOpen(false)} onSubmit={() => void savePhase()} />
      <TrackerFormModal open={offerOpen} title={editing?.kind === "offer" ? "Edit Offer Framework Note" : "Add Offer Framework Note"} schema={offerSchema} values={offerForm} onChange={(key, value) => setOfferForm((current) => ({ ...current, [key]: value }))} onClose={() => setOfferOpen(false)} onSubmit={() => void saveOffer()} />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete AI engineer entry?"
        description={deleteTarget ? `This will remove "${deleteTarget.label}" from the AI engineer tracker.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          if (deleteTarget.kind === "roadmap") void deleteRoadmapTopic(deleteTarget.id);
          if (deleteTarget.kind === "daily") void deleteDailyLog(deleteTarget.id);
          if (deleteTarget.kind === "review") void deleteWeeklyReviewItem(deleteTarget.id);
          if (deleteTarget.kind === "phase") void deletePhaseOverviewItem(deleteTarget.id);
          if (deleteTarget.kind === "offer") void deleteOfferFrameworkEntry(deleteTarget.id);
        }}
      />
    </div>
  );
}

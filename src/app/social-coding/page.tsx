"use client";

import { useMemo, useState } from "react";
import { Github, PencilLine, Plus, Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { OpenLinkButton } from "@/components/ui/open-link-button";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";
import { TrackerCardGrid } from "@/components/ui/tracker-card-grid";
import { TrackerCrudPage } from "@/components/ui/tracker-crud-page";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { TrackerTable } from "@/components/ui/tracker-table";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { CodingActivity, CodingActivityDraft, SocialActivity, SocialActivityDraft } from "@/types/tracker";

const socialPlatforms: SocialActivity["platform"][] = ["LinkedIn", "GitHub", "LeetCode", "Codeforces", "HackerEarth", "Open Source"];
const codingPlatforms: CodingActivity["platform"][] = ["LeetCode", "Codeforces", "HackerEarth", "GitHub"];

const socialSchema: FieldSchema[] = [
  { key: "platform", label: "Platform", type: "select", options: socialPlatforms.map((value) => ({ label: value, value })) },
  { key: "date", label: "Date", type: "date" },
  { key: "metricType", label: "Metric Type" },
  { key: "value", label: "Value" },
  { key: "link", label: "Link" },
  { key: "description", label: "Description", type: "textarea" }
];

const codingSchema: FieldSchema[] = [
  { key: "platform", label: "Platform", type: "select", options: codingPlatforms.map((value) => ({ label: value, value })) },
  { key: "date", label: "Date", type: "date" },
  { key: "title", label: "Title" },
  { key: "solvedCount", label: "Solved Count", type: "number" },
  { key: "rating", label: "Rating", type: "number" },
  { key: "difficulty", label: "Difficulty", type: "select", options: ["Easy", "Medium", "Hard"].map((value) => ({ label: value, value })) },
  { key: "link", label: "Link" }
];

type SocialForm = Record<string, string>;
type CodingForm = Record<string, string>;

const emptySocialForm = (): SocialForm => ({
  platform: "LinkedIn",
  date: "",
  metricType: "",
  value: "",
  link: "",
  description: ""
});

const emptyCodingForm = (): CodingForm => ({
  platform: "LeetCode",
  date: "",
  title: "",
  solvedCount: "",
  rating: "",
  difficulty: "Easy",
  link: ""
});

function socialToForm(item?: SocialActivity): SocialForm {
  return item
    ? {
        platform: item.platform,
        date: item.date,
        metricType: item.metricType,
        value: String(item.value),
        link: item.link ?? "",
        description: item.description ?? ""
      }
    : emptySocialForm();
}

function codingToForm(item?: CodingActivity): CodingForm {
  return item
    ? {
        platform: item.platform,
        date: item.date,
        title: item.title ?? "",
        solvedCount: item.solvedCount ? String(item.solvedCount) : "",
        rating: item.rating ? String(item.rating) : "",
        difficulty: item.difficulty ?? "Easy",
        link: item.link ?? ""
      }
    : emptyCodingForm();
}

function toSocialDraft(form: SocialForm): SocialActivityDraft {
  const numericValue = Number(form.value);
  return {
    platform: form.platform as SocialActivity["platform"],
    date: form.date,
    metricType: form.metricType.trim(),
    value: Number.isNaN(numericValue) ? form.value.trim() : numericValue,
    link: form.link.trim() || undefined,
    description: form.description.trim() || undefined
  };
}

function toCodingDraft(form: CodingForm): CodingActivityDraft {
  return {
    platform: form.platform as CodingActivity["platform"],
    date: form.date,
    title: form.title.trim() || undefined,
    solvedCount: form.solvedCount ? Number(form.solvedCount) : undefined,
    rating: form.rating ? Number(form.rating) : undefined,
    difficulty: (form.difficulty || undefined) as CodingActivity["difficulty"],
    link: form.link.trim() || undefined
  };
}

export default function SocialCodingPage() {
  const socialActivities = useTrackerStore((state) => state.socialActivities);
  const codingActivities = useTrackerStore((state) => state.codingActivities);
  const addSocialActivity = useTrackerStore((state) => state.addSocialActivity);
  const updateSocialActivityItem = useTrackerStore((state) => state.updateSocialActivityItem);
  const deleteSocialActivity = useTrackerStore((state) => state.deleteSocialActivity);
  const addCodingActivity = useTrackerStore((state) => state.addCodingActivity);
  const updateCodingActivityItem = useTrackerStore((state) => state.updateCodingActivityItem);
  const deleteCodingActivity = useTrackerStore((state) => state.deleteCodingActivity);

  const [socialSearch, setSocialSearch] = useState("");
  const [codingSearch, setCodingSearch] = useState("");
  const [socialOpen, setSocialOpen] = useState(false);
  const [codingOpen, setCodingOpen] = useState(false);
  const [editingSocialId, setEditingSocialId] = useState<string | null>(null);
  const [editingCodingId, setEditingCodingId] = useState<string | null>(null);
  const [socialForm, setSocialForm] = useState<SocialForm>(emptySocialForm);
  const [codingForm, setCodingForm] = useState<CodingForm>(emptyCodingForm);
  const [socialDeleteTarget, setSocialDeleteTarget] = useState<SocialActivity | null>(null);
  const [codingDeleteTarget, setCodingDeleteTarget] = useState<CodingActivity | null>(null);

  const filteredSocial = useMemo(() => {
    const query = socialSearch.trim().toLowerCase();
    return socialActivities.filter((item) => {
      const haystack = [item.platform, item.metricType, String(item.value), item.description].filter(Boolean).join(" ").toLowerCase();
      return query ? haystack.includes(query) : true;
    });
  }, [socialActivities, socialSearch]);

  const filteredCoding = useMemo(() => {
    const query = codingSearch.trim().toLowerCase();
    return codingActivities.filter((item) => {
      const haystack = [item.platform, item.title, item.difficulty, item.date].filter(Boolean).join(" ").toLowerCase();
      return query ? haystack.includes(query) : true;
    });
  }, [codingActivities, codingSearch]);

  const linkedinFollowers = socialActivities.find((item) => item.platform === "LinkedIn" && item.metricType.toLowerCase() === "followers")?.value ?? "--";
  const solvedTotal = codingActivities.reduce((sum, item) => sum + (item.solvedCount ?? 0), 0);
  const platforms = new Set(codingActivities.map((item) => item.platform)).size;

  const saveSocial = async () => {
    const draft = toSocialDraft(socialForm);
    if (!draft.date || !draft.metricType || draft.value === "") {
      return;
    }

    if (editingSocialId) {
      const current = socialActivities.find((item) => item.id === editingSocialId);
      if (!current) {
        return;
      }

      await updateSocialActivityItem({
        ...current,
        ...draft,
        platform: draft.platform
      });
    } else {
      await addSocialActivity(draft);
    }

    setSocialOpen(false);
    setEditingSocialId(null);
    setSocialForm(emptySocialForm());
  };

  const saveCoding = async () => {
    const draft = toCodingDraft(codingForm);
    if (!draft.date) {
      return;
    }

    if (editingCodingId) {
      const current = codingActivities.find((item) => item.id === editingCodingId);
      if (!current) {
        return;
      }

      await updateCodingActivityItem({
        ...current,
        ...draft,
        platform: draft.platform
      });
    } else {
      await addCodingActivity(draft);
    }

    setCodingOpen(false);
    setEditingCodingId(null);
    setCodingForm(emptyCodingForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Social & Coding Hub"
        title="Track online growth, coding streaks, and community wins."
        description="Both social metrics and coding activity now support full CRUD, search, links, and persistent notes without changing the current look."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="linkedin" label="LinkedIn Followers" value={`${linkedinFollowers}`} detail="Live from the current social activity records." accent="teal" />
        <StatCard iconName="github" label="Problems / Activity" value={`${solvedTotal}`} detail={`${platforms} coding platform${platforms === 1 ? "" : "s"} are represented in the current records.`} accent="yellow" />
        <StatCard iconName="usersRound" label="Social Entries" value={`${socialActivities.length}`} detail="All social and contribution metrics flow through the shared tracker model." accent="coral" />
      </div>

      <TrackerCrudPage
        title="Social Metrics"
        description="Track audience growth, community actions, and contribution milestones with direct links back to the original source."
        search={socialSearch}
        onSearch={setSocialSearch}
        hasItems={filteredSocial.length > 0}
        emptyTitle="No matching social entries"
        emptyDescription="Add a metric entry to start tracking social growth."
        action={
          <button type="button" onClick={() => { setEditingSocialId(null); setSocialForm(emptySocialForm()); setSocialOpen(true); }} className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
            <Plus className="h-4 w-4" />
            Add Social Entry
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredSocial}
            columns={[
              { key: "platform", header: "Platform", render: (item) => <div><p className="font-black">{item.platform}</p><p className="text-xs text-quest-muted">{item.date}</p></div> },
              { key: "metric", header: "Metric", render: (item) => item.metricType },
              { key: "value", header: "Value", render: (item) => String(item.value) },
              {
                key: "actions",
                header: "Actions",
                render: (item) => (
                  <div className="flex flex-wrap gap-2">
                    <OpenLinkButton href={item.link} label={`${item.platform} ${item.metricType}`} />
                    <button type="button" onClick={() => { setEditingSocialId(item.id); setSocialForm(socialToForm(item)); setSocialOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                    <button type="button" onClick={() => setSocialDeleteTarget(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                  </div>
                )
              }
            ]}
          />
        </div>

        <div className="xl:hidden">
          <TrackerCardGrid>
            {filteredSocial.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <h3 className="text-lg font-black text-quest-navy">{item.platform}</h3>
                <p className="mt-1 text-sm text-quest-muted">{item.metricType}: {String(item.value)}</p>
                {item.description ? <p className="mt-3 text-sm leading-6 text-quest-muted">{item.description}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <OpenLinkButton href={item.link} label={`${item.platform} ${item.metricType}`} />
                  <button type="button" onClick={() => { setEditingSocialId(item.id); setSocialForm(socialToForm(item)); setSocialOpen(true); }} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">
                    <PencilLine className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => setSocialDeleteTarget(item)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </TrackerCardGrid>
        </div>
      </TrackerCrudPage>

      <SectionCard
        title="Coding Activity"
        description="Keep solved counts, ratings, and challenge links together so your coding streak is easy to update."
        action={
          <button type="button" onClick={() => { setEditingCodingId(null); setCodingForm(emptyCodingForm()); setCodingOpen(true); }} className="inline-flex items-center gap-2 rounded-full bg-quest-navy px-4 py-2 font-bold text-white">
            <Github className="h-4 w-4" />
            Add Coding Entry
          </button>
        }
      >
        <TrackerCrudPage
          title="Coding Activity"
          description=""
          search={codingSearch}
          onSearch={setCodingSearch}
          hasItems={filteredCoding.length > 0}
          emptyTitle="No matching coding entries"
          emptyDescription="Add a coding entry to track solved counts and rating changes."
        >
          <div className="hidden xl:block">
            <TrackerTable
              items={filteredCoding}
              columns={[
                { key: "platform", header: "Platform", render: (item) => <div><p className="font-black">{item.platform}</p><p className="text-xs text-quest-muted">{item.date}</p></div> },
                { key: "title", header: "Title", render: (item) => item.title ?? "-" },
                { key: "solved", header: "Solved", render: (item) => item.solvedCount ?? "-" },
                { key: "rating", header: "Rating", render: (item) => item.rating ?? "-" },
                {
                  key: "actions",
                  header: "Actions",
                  render: (item) => (
                    <div className="flex flex-wrap gap-2">
                      <OpenLinkButton href={item.link} label={item.title || item.platform} />
                      <button type="button" onClick={() => { setEditingCodingId(item.id); setCodingForm(codingToForm(item)); setCodingOpen(true); }} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">Edit</button>
                      <button type="button" onClick={() => setCodingDeleteTarget(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">Delete</button>
                    </div>
                  )
                }
              ]}
            />
          </div>

          <div className="xl:hidden">
            <TrackerCardGrid>
              {filteredCoding.map((item) => (
                <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                  <h3 className="text-lg font-black text-quest-navy">{item.platform}</h3>
                  <p className="mt-1 text-sm text-quest-muted">{item.title || "Tracked entry"} - {item.date}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                    {item.solvedCount ? <span>Solved {item.solvedCount}</span> : null}
                    {item.rating ? <span>Rating {item.rating}</span> : null}
                    {item.difficulty ? <span>{item.difficulty}</span> : null}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <OpenLinkButton href={item.link} label={item.title || item.platform} />
                    <button type="button" onClick={() => { setEditingCodingId(item.id); setCodingForm(codingToForm(item)); setCodingOpen(true); }} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">
                      <PencilLine className="h-4 w-4" />
                      Edit
                    </button>
                    <button type="button" onClick={() => setCodingDeleteTarget(item)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </TrackerCardGrid>
          </div>
        </TrackerCrudPage>
      </SectionCard>

      <TrackerFormModal
        open={socialOpen}
        title={editingSocialId ? "Edit Social Entry" : "Add Social Entry"}
        schema={socialSchema}
        values={socialForm}
        onChange={(key, value) => setSocialForm((current) => ({ ...current, [key]: String(value ?? "") }))}
        onClose={() => setSocialOpen(false)}
        onSubmit={() => void saveSocial()}
      />

      <TrackerFormModal
        open={codingOpen}
        title={editingCodingId ? "Edit Coding Entry" : "Add Coding Entry"}
        schema={codingSchema}
        values={codingForm}
        onChange={(key, value) => setCodingForm((current) => ({ ...current, [key]: String(value ?? "") }))}
        onClose={() => setCodingOpen(false)}
        onSubmit={() => void saveCoding()}
      />

      <ConfirmDeleteDialog
        open={Boolean(socialDeleteTarget)}
        title="Delete social entry?"
        description={socialDeleteTarget ? `This will remove the ${socialDeleteTarget.platform} ${socialDeleteTarget.metricType} entry.` : ""}
        onClose={() => setSocialDeleteTarget(null)}
        onConfirm={() => {
          if (!socialDeleteTarget) {
            return;
          }

          void deleteSocialActivity(socialDeleteTarget.id);
        }}
      />

      <ConfirmDeleteDialog
        open={Boolean(codingDeleteTarget)}
        title="Delete coding entry?"
        description={codingDeleteTarget ? `This will remove the ${codingDeleteTarget.platform} entry from ${codingDeleteTarget.date}.` : ""}
        onClose={() => setCodingDeleteTarget(null)}
        onConfirm={() => {
          if (!codingDeleteTarget) {
            return;
          }

          void deleteCodingActivity(codingDeleteTarget.id);
        }}
      />
    </div>
  );
}

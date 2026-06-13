"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen, BriefcaseBusiness, FolderOpen, GraduationCap, Link2, PencilLine, Pin, Plus, Sparkles, Trash2, Trophy } from "lucide-react";
import { useParams } from "next/navigation";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { GlassPanel } from "@/components/ui/glass-panel";
import { OpenLinkButton } from "@/components/ui/open-link-button";
import { PageHeader } from "@/components/ui/page-header";
import { TrackerCardGrid } from "@/components/ui/tracker-card-grid";
import { TrackerCrudPage } from "@/components/ui/tracker-crud-page";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { TrackerTable } from "@/components/ui/tracker-table";
import { getResourceSectionBySlug, resourceSections } from "@/lib/resource-sections";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { ResourceItem, ResourceItemDraft } from "@/types/tracker";

const sectionIcons = {
  "skills-to-learn": BookOpen,
  "certification-courses": GraduationCap,
  hackathons: Trophy,
  "useful-links": Link2,
  "internship-opportunities": BriefcaseBusiness,
  "linkedin-community": Sparkles
} as const;

const formSchema: FieldSchema[] = [
  { key: "name", label: "Name" },
  { key: "category", label: "Category" },
  { key: "provider", label: "Provider" },
  { key: "dateOrTimeline", label: "Date / Timeline" },
  { key: "status", label: "Status", type: "select", options: ["Saved", "Planned", "In Progress", "Completed", "Upcoming"].map((value) => ({ label: value, value })) },
  { key: "link", label: "Link" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "note", label: "Note", type: "textarea" },
  { key: "pinned", label: "Pinned", type: "checkbox" }
];

type FormState = {
  name: string;
  category: string;
  provider: string;
  dateOrTimeline: string;
  status: string;
  link: string;
  description: string;
  note: string;
  pinned: boolean;
};

const emptyForm = (): FormState => ({
  name: "",
  category: "",
  provider: "",
  dateOrTimeline: "",
  status: "Saved",
  link: "",
  description: "",
  note: "",
  pinned: false
});

function toFormState(item?: ResourceItem): FormState {
  return item
    ? {
        name: item.name,
        category: item.category ?? "",
        provider: item.provider ?? "",
        dateOrTimeline: item.dateOrTimeline ?? "",
        status: item.status,
        link: item.link,
        description: item.description ?? "",
        note: item.note ?? "",
        pinned: Boolean(item.pinned)
      }
    : emptyForm();
}

function toDraft(form: FormState, section: ResourceItem["section"]): ResourceItemDraft {
  return {
    section,
    name: form.name.trim(),
    category: form.category.trim() || undefined,
    provider: form.provider.trim() || undefined,
    dateOrTimeline: form.dateOrTimeline.trim() || undefined,
    status: form.status as ResourceItem["status"],
    link: form.link.trim(),
    description: form.description.trim() || undefined,
    note: form.note.trim() || undefined,
    pinned: form.pinned
  };
}

export default function ResourceSectionPage() {
  const params = useParams<{ section: string }>();
  const sectionMatch = getResourceSectionBySlug(params.section);
  const content = sectionMatch
    ? {
        ...sectionMatch,
        description:
          sectionMatch.slug === "skills-to-learn"
            ? "Track topic ideas, notes, and open-link actions beside each item."
            : sectionMatch.slug === "certification-courses"
              ? "Manage course names, providers, timelines, and direct open-link buttons."
              : sectionMatch.slug === "hackathons"
                ? "Keep events, dates, and links in one editable section."
                : sectionMatch.slug === "useful-links"
                  ? "Pin favorite references and open them directly from the vault."
                  : sectionMatch.slug === "internship-opportunities"
                    ? "Keep opportunity links you want to revisit often."
                    : "Store communities, outreach ideas, and key contacts in one place."
      }
    : undefined;
  const resources = useTrackerStore((state) => state.resources);
  const addResourceItem = useTrackerStore((state) => state.addResourceItem);
  const updateResource = useTrackerStore((state) => state.updateResource);
  const deleteResource = useTrackerStore((state) => state.deleteResource);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<ResourceItem | null>(null);

  const sectionResources = useMemo(() => (content ? resources.filter((item) => item.section === content.section) : []), [content, resources]);
  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return sectionResources.filter((item) => {
      const matchesFilter = statusFilter === "All" ? true : item.status === statusFilter;
      const haystack = [item.name, item.category, item.provider, item.description, item.note].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [search, sectionResources, statusFilter]);

  if (!content) {
    return null;
  }

  const saveResource = async () => {
    const draft = toDraft(form, content.section);
    if (!draft.name || !draft.link) {
      return;
    }

    if (editingId) {
      const current = sectionResources.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateResource({
        ...current,
        ...draft,
        section: draft.section,
        status: draft.status ?? current.status,
        pinned: draft.pinned ?? current.pinned
      });
    } else {
      await addResourceItem(draft);
    }

    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Resource Detail" title={content.title} description={content.description} />

      <GlassPanel className="p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {resourceSections.map((section) => {
            const active = section.slug === content.slug;
            const Icon = sectionIcons[section.slug as keyof typeof sectionIcons];
            return (
              <Link
                key={section.slug}
                href={`/resources/${section.slug}`}
                className={`flex items-center gap-3 rounded-[20px] border px-4 py-4 text-left transition ${
                  active
                    ? "border-[#B7A8FF] bg-[#F5F1FF] text-[#7C67F8] shadow-[0_12px_26px_rgba(124,103,248,0.10)]"
                    : "border-quest-stroke bg-white/85 text-quest-muted hover:border-[#C9BEFF] hover:text-quest-navy"
                }`}
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl border ${active ? "border-[#D8D0FF] bg-white text-[#7C67F8]" : "border-quest-stroke bg-slate-50 text-quest-muted"}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold leading-5">{section.title}</span>
                  <span className="mt-1 block text-xs leading-5 opacity-80">{section.description}</span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 rounded-full border border-quest-stroke bg-white/85 px-4 py-2 text-sm font-bold text-quest-navy"
          >
            <FolderOpen className="h-4 w-4" />
            Back to Vault Overview
          </Link>
        </div>
      </GlassPanel>

      <TrackerCrudPage
        title={content.title}
        description="Search by provider, category, or notes, then edit, pin, open, or remove resources from the same place."
        search={search}
        onSearch={setSearch}
        filterValue={statusFilter}
        filterOptions={["All", "Saved", "Planned", "In Progress", "Completed", "Upcoming"]}
        onFilterChange={setStatusFilter}
        hasItems={filteredItems.length > 0}
        emptyTitle="No matching resources"
        emptyDescription="Try a different search or add a new resource to this section."
        action={
          <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm()); setFormOpen(true); }} className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
            <Plus className="h-4 w-4" />
            Add Resource
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredItems}
            columns={[
              { key: "name", header: "Resource", render: (item) => <div><p className="font-black">{item.name}</p><p className="text-xs text-quest-muted">{item.category ?? item.provider ?? "-"}</p></div> },
              { key: "status", header: "Status", render: (item) => item.status },
              { key: "timeline", header: "Date / Timeline", render: (item) => item.dateOrTimeline ?? "-" },
              { key: "pin", header: "Pinned", render: (item) => (item.pinned ? "Yes" : "No") },
              {
                key: "actions",
                header: "Actions",
                render: (item) => (
                  <div className="flex flex-wrap gap-2">
                    <OpenLinkButton href={item.link} label={item.name} />
                    <button type="button" onClick={() => void updateResource({ ...item, pinned: !item.pinned })} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-[#A97200]">
                      {item.pinned ? "Unpin" : "Pin"}
                    </button>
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
                    <h3 className="text-lg font-black text-quest-navy">{item.name}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.category || item.provider || item.status}</p>
                  </div>
                  {item.pinned ? <Pin className="h-5 w-5 text-[#A97200]" /> : null}
                </div>
                {item.description ? <p className="mt-3 text-sm leading-6 text-quest-muted">{item.description}</p> : null}
                {item.note ? <p className="mt-3 text-sm leading-6 text-quest-muted">Note: {item.note}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <OpenLinkButton href={item.link} label={item.name} />
                  <button type="button" onClick={() => void updateResource({ ...item, pinned: !item.pinned })} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-[#A97200]">
                    <Pin className="h-4 w-4" />
                    {item.pinned ? "Unpin" : "Pin"}
                  </button>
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
        title={editingId ? `Edit ${content.title} Item` : `Add to ${content.title}`}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value as never }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void saveResource()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete resource?"
        description={deleteTarget ? `This will remove "${deleteTarget.name}" from ${content.title}.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteResource(deleteTarget.id);
        }}
      />
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { PencilLine, Plus, Trash2, Users } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { OpenLinkButton } from "@/components/ui/open-link-button";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { TrackerCardGrid } from "@/components/ui/tracker-card-grid";
import { TrackerCrudPage } from "@/components/ui/tracker-crud-page";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { TrackerTable } from "@/components/ui/tracker-table";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { Application, ApplicationDraft, NetworkingContact, NetworkingContactDraft } from "@/types/tracker";

const stageFilterOptions = ["All", "Wishlist", "Applied", "Interview", "Offer", "Closed"] as const;
const contactFilterOptions = ["All", "Planned", "Active", "Completed"] as const;

const applicationSchema: FieldSchema[] = [
  { key: "company", label: "Company" },
  { key: "role", label: "Role" },
  { key: "stage", label: "Stage", type: "select", options: stageFilterOptions.slice(1).map((value) => ({ label: value, value })) },
  { key: "appliedDate", label: "Applied Date", type: "date" },
  { key: "source", label: "Source" },
  { key: "platform", label: "Platform" },
  { key: "jobType", label: "Job Type" },
  { key: "locationRemote", label: "Location / Remote" },
  { key: "followUpDate", label: "Follow-up Date", type: "date" },
  { key: "interviewDate", label: "Interview Date", type: "date" },
  { key: "link", label: "Job Link" },
  { key: "notes", label: "Notes", type: "textarea" }
];

const contactSchema: FieldSchema[] = [
  { key: "name", label: "Name" },
  { key: "roleCompany", label: "Role / Company" },
  { key: "platform", label: "Platform" },
  { key: "profileUrl", label: "Profile URL" },
  { key: "firstContact", label: "First Contact", type: "date" },
  { key: "lastInteraction", label: "Last Interaction", type: "date" },
  { key: "status", label: "Status", type: "select", options: contactFilterOptions.slice(1).map((value) => ({ label: value, value })) },
  { key: "howConnected", label: "How Connected" },
  { key: "nextAction", label: "Next Action" },
  { key: "notes", label: "Notes", type: "textarea" }
];

type ApplicationForm = Record<string, string>;
type ContactForm = Record<string, string>;

const emptyApplicationForm = (): ApplicationForm => ({
  company: "",
  role: "",
  stage: "Wishlist",
  appliedDate: "",
  source: "",
  platform: "",
  jobType: "",
  locationRemote: "",
  followUpDate: "",
  interviewDate: "",
  link: "",
  notes: ""
});

const emptyContactForm = (): ContactForm => ({
  name: "",
  roleCompany: "",
  platform: "",
  profileUrl: "",
  firstContact: "",
  lastInteraction: "",
  status: "Planned",
  howConnected: "",
  nextAction: "",
  notes: ""
});

function applicationToForm(item?: Application): ApplicationForm {
  return item
    ? {
        company: item.company,
        role: item.role,
        stage: item.stage,
        appliedDate: item.appliedDate ?? "",
        source: item.source ?? "",
        platform: item.platform ?? "",
        jobType: item.jobType ?? "",
        locationRemote: item.locationRemote ?? "",
        followUpDate: item.followUpDate ?? "",
        interviewDate: item.interviewDate ?? "",
        link: item.link ?? "",
        notes: item.notes ?? ""
      }
    : emptyApplicationForm();
}

function contactToForm(item?: NetworkingContact): ContactForm {
  return item
    ? {
        name: item.name,
        roleCompany: item.roleCompany ?? "",
        platform: item.platform ?? "",
        profileUrl: item.profileUrl ?? "",
        firstContact: item.firstContact ?? "",
        lastInteraction: item.lastInteraction ?? "",
        status: item.status,
        howConnected: item.howConnected ?? "",
        nextAction: item.nextAction ?? "",
        notes: item.notes ?? ""
      }
    : emptyContactForm();
}

function toApplicationDraft(form: ApplicationForm): ApplicationDraft {
  return {
    company: form.company.trim(),
    role: form.role.trim(),
    stage: form.stage as Application["stage"],
    appliedDate: form.appliedDate || undefined,
    source: form.source.trim() || undefined,
    platform: form.platform.trim() || undefined,
    jobType: form.jobType.trim() || undefined,
    locationRemote: form.locationRemote.trim() || undefined,
    followUpDate: form.followUpDate || undefined,
    interviewDate: form.interviewDate || undefined,
    link: form.link.trim() || undefined,
    notes: form.notes.trim() || undefined
  };
}

function toContactDraft(form: ContactForm): NetworkingContactDraft {
  return {
    name: form.name.trim(),
    roleCompany: form.roleCompany.trim() || undefined,
    platform: form.platform.trim() || undefined,
    profileUrl: form.profileUrl.trim() || undefined,
    firstContact: form.firstContact || undefined,
    lastInteraction: form.lastInteraction || undefined,
    status: form.status as NetworkingContact["status"],
    howConnected: form.howConnected.trim() || undefined,
    nextAction: form.nextAction.trim() || undefined,
    notes: form.notes.trim() || undefined
  };
}

export default function CareerPage() {
  const applications = useTrackerStore((state) => state.applications);
  const networkingContacts = useTrackerStore((state) => state.networkingContacts);
  const addApplication = useTrackerStore((state) => state.addApplication);
  const updateApplicationItem = useTrackerStore((state) => state.updateApplicationItem);
  const deleteApplication = useTrackerStore((state) => state.deleteApplication);
  const addNetworkingContact = useTrackerStore((state) => state.addNetworkingContact);
  const updateNetworkingContactItem = useTrackerStore((state) => state.updateNetworkingContactItem);
  const deleteNetworkingContact = useTrackerStore((state) => state.deleteNetworkingContact);

  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<(typeof stageFilterOptions)[number]>("All");
  const [contactSearch, setContactSearch] = useState("");
  const [contactFilter, setContactFilter] = useState<(typeof contactFilterOptions)[number]>("All");
  const [applicationOpen, setApplicationOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [applicationForm, setApplicationForm] = useState<ApplicationForm>(emptyApplicationForm);
  const [contactForm, setContactForm] = useState<ContactForm>(emptyContactForm);
  const [editingApplicationId, setEditingApplicationId] = useState<string | null>(null);
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [applicationDeleteTarget, setApplicationDeleteTarget] = useState<Application | null>(null);
  const [contactDeleteTarget, setContactDeleteTarget] = useState<NetworkingContact | null>(null);

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();
    return applications.filter((item) => {
      const matchesFilter = stageFilter === "All" ? true : item.stage === stageFilter;
      const haystack = [item.company, item.role, item.source, item.platform, item.notes, item.locationRemote].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [applications, search, stageFilter]);

  const filteredContacts = useMemo(() => {
    const query = contactSearch.trim().toLowerCase();
    return networkingContacts.filter((item) => {
      const matchesFilter = contactFilter === "All" ? true : item.status === contactFilter;
      const haystack = [item.name, item.roleCompany, item.platform, item.nextAction, item.notes].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [networkingContacts, contactSearch, contactFilter]);

  const interviews = applications.filter((application) => application.stage === "Interview").length;
  const offers = applications.filter((application) => application.stage === "Offer").length;
  const activeContacts = networkingContacts.filter((item) => item.status === "Active").length;

  const saveApplication = async () => {
    const draft = toApplicationDraft(applicationForm);
    if (!draft.company || !draft.role) {
      return;
    }

    if (editingApplicationId) {
      const current = applications.find((item) => item.id === editingApplicationId);
      if (!current) {
        return;
      }

      await updateApplicationItem({
        ...current,
        ...draft,
        stage: draft.stage
      });
    } else {
      await addApplication(draft);
    }

    setApplicationOpen(false);
    setEditingApplicationId(null);
    setApplicationForm(emptyApplicationForm());
  };

  const saveContact = async () => {
    const draft = toContactDraft(contactForm);
    if (!draft.name) {
      return;
    }

    if (editingContactId) {
      const current = networkingContacts.find((item) => item.id === editingContactId);
      if (!current) {
        return;
      }

      await updateNetworkingContactItem({
        ...current,
        ...draft,
        status: draft.status ?? current.status
      });
    } else {
      await addNetworkingContact(draft);
    }

    setContactOpen(false);
    setEditingContactId(null);
    setContactForm(emptyContactForm());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Career Hub"
        title="Keep applications and networking in one bright command center."
        description="Both the job pipeline and the outreach tracker are now fully editable, searchable, filterable, and persistent."
      />
      <div className="grid gap-4 lg:grid-cols-4">
        <StatCard iconName="briefcaseBusiness" label="Pipeline Size" value={`${applications.length}`} detail="All tracked applications flow through these stages." accent="teal" />
        <StatCard iconName="users" label="Interview Active" value={`${interviews}`} detail="A quick view of how much follow-up and prep is currently needed." accent="yellow" />
        <StatCard iconName="messageSquareMore" label="Offers" value={`${offers}`} detail="Offer-stage entries are surfaced here as the most important outcomes." accent="coral" />
        <StatCard iconName="sparkles" label="Active Contacts" value={`${activeContacts}`} detail="Networking activity stays visible beside the job pipeline." accent="green" />
      </div>

      <TrackerCrudPage
        title="Application Pipeline"
        description="Track where every opportunity sits, when to follow up, and keep the original role link close."
        search={search}
        onSearch={setSearch}
        filterValue={stageFilter}
        filterOptions={[...stageFilterOptions]}
        onFilterChange={(value) => setStageFilter(value as (typeof stageFilterOptions)[number])}
        hasItems={filteredApplications.length > 0}
        emptyTitle="No matching applications"
        emptyDescription="Try a different search or add an application to your pipeline."
        action={
          <button
            type="button"
            onClick={() => {
              setEditingApplicationId(null);
              setApplicationForm(emptyApplicationForm());
              setApplicationOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Add Application
          </button>
        }
      >
        <div className="hidden xl:block">
          <TrackerTable
            items={filteredApplications}
            columns={[
              { key: "company", header: "Company", render: (item) => <div><p className="font-black">{item.company}</p><p className="text-xs text-quest-muted">{item.role}</p></div> },
              { key: "stage", header: "Stage", render: (item) => <StatusBadge value={item.stage} /> },
              { key: "applied", header: "Applied", render: (item) => item.appliedDate ?? "-" },
              { key: "followup", header: "Follow-up", render: (item) => item.followUpDate ?? "-" },
              {
                key: "actions",
                header: "Actions",
                render: (item) => (
                  <div className="flex flex-wrap gap-2">
                    <OpenLinkButton href={item.link} label={`${item.company} ${item.role}`} />
                    <button
                      type="button"
                      onClick={() => {
                        setEditingApplicationId(item.id);
                        setApplicationForm(applicationToForm(item));
                        setApplicationOpen(true);
                      }}
                      className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy"
                    >
                      Edit
                    </button>
                    <button type="button" onClick={() => setApplicationDeleteTarget(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
                      Delete
                    </button>
                  </div>
                )
              }
            ]}
          />
        </div>

        <div className="xl:hidden">
          <TrackerCardGrid>
            {filteredApplications.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black text-quest-navy">{item.company}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.role}</p>
                  </div>
                  <StatusBadge value={item.stage} />
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-quest-muted">
                  {item.appliedDate ? <span>Applied {item.appliedDate}</span> : null}
                  {item.followUpDate ? <span>Follow up {item.followUpDate}</span> : null}
                  {item.platform ? <span>{item.platform}</span> : null}
                </div>
                {item.notes ? <p className="mt-3 text-sm leading-6 text-quest-muted">{item.notes}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <OpenLinkButton href={item.link} label={`${item.company} ${item.role}`} />
                  <button
                    type="button"
                    onClick={() => {
                      setEditingApplicationId(item.id);
                      setApplicationForm(applicationToForm(item));
                      setApplicationOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy"
                  >
                    <PencilLine className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => setApplicationDeleteTarget(item)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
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
        title="Networking Contacts"
        description="Keep warm outreach, profile links, last interaction, and next steps beside the application pipeline."
        action={
          <button
            type="button"
            onClick={() => {
              setEditingContactId(null);
              setContactForm(emptyContactForm());
              setContactOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-quest-navy px-4 py-2 font-bold text-white"
          >
            <Users className="h-4 w-4" />
            Add Contact
          </button>
        }
      >
        <TrackerCrudPage
          title="Networking Contacts"
          description=""
          search={contactSearch}
          onSearch={setContactSearch}
          filterValue={contactFilter}
          filterOptions={[...contactFilterOptions]}
          onFilterChange={(value) => setContactFilter(value as (typeof contactFilterOptions)[number])}
          hasItems={filteredContacts.length > 0}
          emptyTitle="No matching contacts"
          emptyDescription="Add a contact to keep networking momentum visible."
        >
          <div className="hidden xl:block">
            <TrackerTable
              items={filteredContacts}
              columns={[
                { key: "name", header: "Name", render: (item) => <div><p className="font-black">{item.name}</p><p className="text-xs text-quest-muted">{item.roleCompany ?? "-"}</p></div> },
                { key: "platform", header: "Platform", render: (item) => item.platform ?? "-" },
                { key: "status", header: "Status", render: (item) => <StatusBadge value={item.status} /> },
                { key: "next", header: "Next Action", render: (item) => item.nextAction ?? "-" },
                {
                  key: "actions",
                  header: "Actions",
                  render: (item) => (
                    <div className="flex flex-wrap gap-2">
                      <OpenLinkButton href={item.profileUrl} label={item.name} />
                      <button
                        type="button"
                        onClick={() => {
                          setEditingContactId(item.id);
                          setContactForm(contactToForm(item));
                          setContactOpen(true);
                        }}
                        className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy"
                      >
                        Edit
                      </button>
                      <button type="button" onClick={() => setContactDeleteTarget(item)} className="rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
                        Delete
                      </button>
                    </div>
                  )
                }
              ]}
            />
          </div>

          <div className="xl:hidden">
            <TrackerCardGrid>
              {filteredContacts.map((item) => (
                <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-black text-quest-navy">{item.name}</h3>
                      <p className="mt-1 text-sm text-quest-muted">{item.roleCompany ?? item.platform ?? "Contact"}</p>
                    </div>
                    <StatusBadge value={item.status} />
                  </div>
                  {item.nextAction ? <p className="mt-3 text-sm leading-6 text-quest-muted">Next: {item.nextAction}</p> : null}
                  {item.notes ? <p className="mt-3 text-sm leading-6 text-quest-muted">{item.notes}</p> : null}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <OpenLinkButton href={item.profileUrl} label={item.name} />
                    <button
                      type="button"
                      onClick={() => {
                        setEditingContactId(item.id);
                        setContactForm(contactToForm(item));
                        setContactOpen(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy"
                    >
                      <PencilLine className="h-4 w-4" />
                      Edit
                    </button>
                    <button type="button" onClick={() => setContactDeleteTarget(item)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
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
        open={applicationOpen}
        title={editingApplicationId ? "Edit Application" : "Add Application"}
        schema={applicationSchema}
        values={applicationForm}
        onChange={(key, value) => setApplicationForm((current) => ({ ...current, [key]: String(value ?? "") }))}
        onClose={() => setApplicationOpen(false)}
        onSubmit={() => void saveApplication()}
      />

      <TrackerFormModal
        open={contactOpen}
        title={editingContactId ? "Edit Contact" : "Add Contact"}
        schema={contactSchema}
        values={contactForm}
        onChange={(key, value) => setContactForm((current) => ({ ...current, [key]: String(value ?? "") }))}
        onClose={() => setContactOpen(false)}
        onSubmit={() => void saveContact()}
      />

      <ConfirmDeleteDialog
        open={Boolean(applicationDeleteTarget)}
        title="Delete application?"
        description={applicationDeleteTarget ? `This will remove "${applicationDeleteTarget.company} - ${applicationDeleteTarget.role}" from the pipeline.` : ""}
        onClose={() => setApplicationDeleteTarget(null)}
        onConfirm={() => {
          if (!applicationDeleteTarget) {
            return;
          }

          void deleteApplication(applicationDeleteTarget.id);
        }}
      />

      <ConfirmDeleteDialog
        open={Boolean(contactDeleteTarget)}
        title="Delete contact?"
        description={contactDeleteTarget ? `This will remove "${contactDeleteTarget.name}" from networking contacts.` : ""}
        onClose={() => setContactDeleteTarget(null)}
        onConfirm={() => {
          if (!contactDeleteTarget) {
            return;
          }

          void deleteNetworkingContact(contactDeleteTarget.id);
        }}
      />
    </div>
  );
}

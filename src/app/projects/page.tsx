"use client";

import { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Clock3,
  FolderKanban,
  PencilLine,
  Plus,
  Rocket,
  Search,
  Sparkles,
  Trash2
} from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import type { FieldSchema } from "@/components/ui/field-renderer";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Mascot } from "@/components/ui/mascot";
import { OpenLinkButton } from "@/components/ui/open-link-button";
import { SearchInput } from "@/components/ui/search-input";
import { StatusBadge } from "@/components/ui/status-badge";
import { TrackerFormModal } from "@/components/ui/tracker-form-modal";
import { useTrackerStore } from "@/store/useTrackerStore";
import type { Project, ProjectDraft } from "@/types/tracker";

const filterOptions = ["All", "Planned", "In Progress", "Completed"] as const;

const formSchema: FieldSchema[] = [
  { key: "name", label: "Project Name" },
  { key: "phase", label: "Phase" },
  { key: "category", label: "Category" },
  { key: "problemSolved", label: "Problem Solved", type: "textarea" },
  { key: "techStack", label: "Tech Stack" },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: filterOptions.slice(1).map((value) => ({ label: value, value }))
  },
  { key: "completionPercent", label: "Completion Percent", type: "number" },
  { key: "githubUrl", label: "GitHub URL" },
  { key: "liveUrl", label: "Live URL" },
  { key: "readmeDone", label: "README Done", type: "checkbox" },
  { key: "notesBlockers", label: "Notes / Blockers", type: "textarea" }
];

type FormState = {
  name: string;
  phase: string;
  category: string;
  problemSolved: string;
  techStack: string;
  status: string;
  completionPercent: string;
  githubUrl: string;
  liveUrl: string;
  readmeDone: boolean;
  notesBlockers: string;
};

const emptyForm = (): FormState => ({
  name: "",
  phase: "",
  category: "",
  problemSolved: "",
  techStack: "",
  status: "Planned",
  completionPercent: "0",
  githubUrl: "",
  liveUrl: "",
  readmeDone: false,
  notesBlockers: ""
});

function toFormState(project?: Project): FormState {
  if (!project) {
    return emptyForm();
  }

  return {
    name: project.name,
    phase: project.phase ?? "",
    category: project.category ?? "",
    problemSolved: project.problemSolved ?? "",
    techStack: (project.techStack ?? []).join(", "),
    status: project.status,
    completionPercent: String(project.completionPercent),
    githubUrl: project.githubUrl ?? "",
    liveUrl: project.liveUrl ?? "",
    readmeDone: Boolean(project.readmeDone),
    notesBlockers: project.notesBlockers ?? ""
  };
}

function toDraft(form: FormState): ProjectDraft {
  return {
    name: form.name.trim(),
    phase: form.phase.trim() || undefined,
    category: form.category.trim() || undefined,
    problemSolved: form.problemSolved.trim() || undefined,
    techStack: form.techStack
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    status: form.status as Project["status"],
    completionPercent: form.completionPercent ? Number(form.completionPercent) : 0,
    githubUrl: form.githubUrl.trim() || undefined,
    liveUrl: form.liveUrl.trim() || undefined,
    readmeDone: form.readmeDone,
    notesBlockers: form.notesBlockers.trim() || undefined
  };
}

function getProjectAccent(index: number) {
  const accents = [
    {
      iconBg: "from-[#EAF9F0] to-white text-[#2F9D65]",
      chipTone: "bg-[#EEF7FF] text-[#3B82F6]",
      progress: "from-[#42C97A] to-[#2F9D65]"
    },
    {
      iconBg: "from-[#F2EEFF] to-white text-[#7C67F8]",
      chipTone: "bg-[#F2EEFF] text-[#7C67F8]",
      progress: "from-[#60A5FA] to-[#2563EB]"
    },
    {
      iconBg: "from-[#FFF1E7] to-white text-[#F97316]",
      chipTone: "bg-[#FFF5E8] text-[#F59E0B]",
      progress: "from-[#4ADE80] to-[#22C55E]"
    }
  ];

  return accents[index % accents.length];
}

function getStatusPill(status: Project["status"]) {
  if (status === "Completed") {
    return "bg-[#EAF9F0] text-[#2F9D65]";
  }

  if (status === "In Progress") {
    return "bg-[#EEF7FF] text-[#3B82F6]";
  }

  return "bg-slate-100 text-quest-muted";
}

export default function ProjectsPage() {
  const projects = useTrackerStore((state) => state.projects);
  const addProject = useTrackerStore((state) => state.addProject);
  const updateProjectItem = useTrackerStore((state) => state.updateProjectItem);
  const deleteProject = useTrackerStore((state) => state.deleteProject);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof filterOptions)[number]>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((item) => {
      const matchesFilter = statusFilter === "All" ? true : item.status === statusFilter;
      const haystack = [item.name, item.phase, item.category, item.problemSolved, item.notesBlockers, (item.techStack ?? []).join(" ")]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesSearch = query ? haystack.includes(query) : true;
      return matchesFilter && matchesSearch;
    });
  }, [projects, search, statusFilter]);

  const inProgress = projects.filter((project) => project.status === "In Progress").length;
  const shipped = projects.filter((project) => project.completionPercent >= 100 || project.status === "Completed").length;

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setFormOpen(true);
  };

  const openEdit = (item: Project) => {
    setEditingId(item.id);
    setForm(toFormState(item));
    setFormOpen(true);
  };

  const handleSubmit = async () => {
    const draft = toDraft(form);
    if (!draft.name) {
      return;
    }

    if (editingId) {
      const current = projects.find((item) => item.id === editingId);
      if (!current) {
        return;
      }

      await updateProjectItem({
        ...current,
        ...draft,
        status: draft.status ?? current.status,
        completionPercent: draft.completionPercent ?? current.completionPercent,
        techStack: draft.techStack ?? current.techStack
      });
    } else {
      await addProject(draft);
    }

    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm());
  };

  return (
    <div className="space-y-6">
      <GlassPanel className="relative overflow-hidden px-6 py-8 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(139,92,246,0.07),transparent_28%),radial-gradient(circle_at_78%_26%,rgba(16,189,180,0.08),transparent_24%),radial-gradient(circle_at_85%_75%,rgba(255,200,61,0.08),transparent_18%)]" />
        <div className="relative grid gap-8 xl:grid-cols-[1.15fr_0.85fr] xl:items-end">
          <div className="min-w-0">
            <h1 className="text-5xl font-black tracking-tight text-quest-navy sm:text-6xl">Projects Lab</h1>
            <p className="mt-4 text-lg text-quest-muted">Build. Solve. Ship. Make an impact.</p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-[28px] border border-quest-stroke bg-white/88 p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="rounded-[24px] bg-[#F2EEFF] p-4 text-[#7C67F8]">
                    <FolderKanban className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-quest-muted">Total Projects</p>
                    <p className="mt-1 text-5xl font-black text-[#6B5DFF]">{projects.length}</p>
                    <p className="mt-1 text-sm text-quest-muted">All time</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-quest-stroke bg-white/88 p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="rounded-[24px] bg-[#EEF7FF] p-4 text-[#3B82F6]">
                    <Clock3 className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-quest-muted">In Progress</p>
                    <p className="mt-1 text-5xl font-black text-[#3B82F6]">{inProgress}</p>
                    <p className="mt-1 text-sm text-quest-muted">Currently building</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-quest-stroke bg-white/88 p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="rounded-[24px] bg-[#EAF9F0] p-4 text-[#2F9D65]">
                    <Rocket className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-quest-muted">Shipped</p>
                    <p className="mt-1 text-5xl font-black text-[#2F9D65]">{shipped}</p>
                    <p className="mt-1 text-sm text-quest-muted">Live and making impact</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[250px] items-end justify-center">
            <div className="absolute bottom-10 left-8 h-[2px] w-20 bg-[#D7D0FF]" />
            <div className="absolute bottom-20 left-20 h-16 w-8 rounded-t-full border border-[#D7D0FF]/70 border-b-0" />
            <div className="absolute bottom-10 left-36 h-[2px] w-16 bg-[#D7D0FF]" />
            <div className="absolute bottom-16 left-44 h-10 w-7 rounded-t-full border border-[#D7D0FF]/70 border-b-0" />
            <div className="absolute bottom-10 right-14 h-[2px] w-24 bg-[#D7D0FF]" />
            <div className="absolute bottom-18 right-20 h-14 w-7 rounded-t-full border border-[#D7D0FF]/70 border-b-0" />
            <div className="absolute bottom-10 right-36 h-[2px] w-18 bg-[#D7D0FF]" />
            <div className="absolute bottom-14 right-40 h-9 w-6 rounded-t-full border border-[#D7D0FF]/70 border-b-0" />
            <div className="scale-[0.98]">
              <Mascot size="lg" />
            </div>
          </div>
        </div>
      </GlassPanel>

      <GlassPanel className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0 xl:max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-quest-muted">Project Controls</p>
            <p className="mt-2 text-sm leading-6 text-quest-muted">
              Search your builds, filter the current stage, and update lab entries without leaving this board.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-3 xl:flex-row xl:items-center">
            <div className="relative min-w-0 xl:w-[320px]">
              <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-quest-muted">
                <Search className="h-4 w-4" />
              </div>
              <SearchInput value={search} onChange={setSearch} placeholder="Search projects lab" />
            </div>
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStatusFilter(option)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    statusFilter === option
                      ? "bg-[#F2EEFF] text-[#7C67F8] shadow-sm"
                      : "border border-quest-stroke bg-white text-quest-muted hover:border-[#C9BEFF] hover:text-quest-navy"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
              <Plus className="h-4 w-4" />
              Add Project
            </button>
          </div>
        </div>
      </GlassPanel>

      <div className="space-y-4">
        {filteredItems.length > 0 ? (
          filteredItems.map((project, index) => {
            const accent = getProjectAccent(index);
            const percent = Math.max(0, Math.min(100, project.completionPercent));
            return (
              <GlassPanel key={project.id} className="p-5 sm:p-7">
                <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr] xl:items-center">
                  <div className="flex gap-5">
                    <div className={`hidden h-28 w-28 shrink-0 rounded-[28px] bg-gradient-to-br p-6 sm:grid sm:place-items-center ${accent.iconBg}`}>
                      <Sparkles className="h-12 w-12" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-start gap-3">
                        <div>
                          <h2 className="text-3xl font-black text-quest-navy">{project.name}</h2>
                          <p className="mt-2 text-lg leading-8 text-quest-muted">
                            {project.problemSolved || project.notesBlockers || project.category || "A project tracked inside your Questify lab."}
                          </p>
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {(project.techStack ?? []).map((tech) => (
                          <span key={tech} className={`rounded-full px-4 py-2 text-sm font-bold ${accent.chipTone}`}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <OpenLinkButton href={project.githubUrl} label={`${project.name} GitHub`} />
                        <OpenLinkButton href={project.liveUrl} label={`${project.name} live project`} />
                        <button type="button" onClick={() => openEdit(project)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-navy">
                          <PencilLine className="h-4 w-4" />
                          Edit
                        </button>
                        <button type="button" onClick={() => setDeleteTarget(project)} className="inline-flex items-center gap-2 rounded-full border border-quest-stroke px-3 py-2 text-sm font-bold text-quest-coral">
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-lg font-bold ${getStatusPill(project.status)}`}>
                      <span className="h-3 w-3 rounded-full bg-current opacity-80" />
                      {project.status === "Completed" ? "Shipped" : project.status}
                    </div>
                    <p className="mt-5 text-3xl font-black text-quest-navy">{percent}% complete</p>
                    <div className="mt-4 h-4 rounded-full bg-slate-100">
                      <div className={`h-full rounded-full bg-gradient-to-r ${accent.progress}`} style={{ width: `${percent}%` }} />
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-quest-muted">
                      {project.phase ? <span>Phase: {project.phase}</span> : null}
                      {project.category ? <span>Category: {project.category}</span> : null}
                      {project.readmeDone ? <span>README ready</span> : null}
                    </div>
                    {project.notesBlockers ? (
                      <div className="mt-4 rounded-[20px] border border-quest-stroke bg-white/75 px-4 py-3 text-sm leading-6 text-quest-muted">
                        Blocker note: {project.notesBlockers}
                      </div>
                    ) : null}
                  </div>
                </div>
              </GlassPanel>
            );
          })
        ) : (
          <GlassPanel className="px-6 py-14 text-center">
            <h3 className="text-2xl font-black text-quest-navy">No matching projects</h3>
            <p className="mt-3 text-sm leading-6 text-quest-muted">Try a different search or add a new project to the lab.</p>
          </GlassPanel>
        )}
      </div>

      <TrackerFormModal
        open={formOpen}
        title={editingId ? "Edit Project" : "Add Project"}
        schema={formSchema}
        values={form}
        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value }))}
        onClose={() => setFormOpen(false)}
        onSubmit={() => void handleSubmit()}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete project?"
        description={deleteTarget ? `This will remove "${deleteTarget.name}" from the project bench.` : ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          void deleteProject(deleteTarget.id);
        }}
      />
    </div>
  );
}

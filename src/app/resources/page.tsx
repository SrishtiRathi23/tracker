"use client";

import Link from "next/link";
import { BookOpen, BriefcaseBusiness, FolderOpen, GraduationCap, Link2, Sparkles, Trophy } from "lucide-react";
import { useMemo, useState } from "react";

import { GlassPanel } from "@/components/ui/glass-panel";
import { resourceSections } from "@/lib/resource-sections";
import { useTrackerStore } from "@/store/useTrackerStore";

const sectionIcons = {
  "skills-to-learn": BookOpen,
  "certification-courses": GraduationCap,
  hackathons: Trophy,
  "useful-links": Link2,
  "internship-opportunities": BriefcaseBusiness,
  "linkedin-community": Sparkles
} as const;

export default function ResourcesPage() {
  const resources = useTrackerStore((state) => state.resources);
  const [selectedSlug, setSelectedSlug] = useState(resourceSections[0]?.slug ?? "skills-to-learn");

  const selectedSection = useMemo(
    () => resourceSections.find((section) => section.slug === selectedSlug) ?? resourceSections[0],
    [selectedSlug]
  );

  const selectedItems = useMemo(
    () => resources.filter((item) => item.section === selectedSection.section),
    [resources, selectedSection.section]
  );
  const pinnedCount = selectedItems.filter((item) => item.pinned).length;
  const completedCount = selectedItems.filter((item) => item.status === "Completed").length;

  return (
    <div className="space-y-6">
      <GlassPanel className="relative overflow-hidden px-6 py-8 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_26%,rgba(124,103,248,0.08),transparent_28%),radial-gradient(circle_at_84%_24%,rgba(16,189,180,0.08),transparent_24%),radial-gradient(circle_at_82%_78%,rgba(255,200,61,0.08),transparent_18%)]" />
        <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-quest-teal">Resource Vault</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-quest-navy sm:text-5xl">
              Open your resources like a
              <span className="block bg-gradient-to-r from-[#6B5DFF] to-[#9A7CFF] bg-clip-text text-transparent">
                library of quest boosters.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-quest-muted sm:text-lg">
              Switch between sections from one place, preview what is saved, and jump straight into the area you want without hunting through separate cards.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] border border-white/80 bg-white/88 px-5 py-4 shadow-sm">
              <p className="text-sm font-semibold text-quest-muted">Sections</p>
              <p className="mt-2 text-3xl font-black text-quest-navy">{resourceSections.length}</p>
            </div>
            <div className="rounded-[24px] border border-white/80 bg-white/88 px-5 py-4 shadow-sm">
              <p className="text-sm font-semibold text-quest-muted">Saved Items</p>
              <p className="mt-2 text-3xl font-black text-quest-navy">{resources.length}</p>
            </div>
            <div className="rounded-[24px] border border-white/80 bg-white/88 px-5 py-4 shadow-sm">
              <p className="text-sm font-semibold text-quest-muted">Pinned</p>
              <p className="mt-2 text-3xl font-black text-quest-navy">{resources.filter((item) => item.pinned).length}</p>
            </div>
          </div>
        </div>
      </GlassPanel>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {resourceSections.map((section) => {
          const active = selectedSection.slug === section.slug;
          const Icon = sectionIcons[section.slug as keyof typeof sectionIcons];
          return (
            <button
              key={section.slug}
              type="button"
              onClick={() => setSelectedSlug(section.slug)}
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
            </button>
          );
        })}
      </div>

      <GlassPanel className="overflow-hidden p-6 sm:p-7">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div className="max-w-2xl">
            <div className={`inline-flex rounded-2xl bg-gradient-to-br ${selectedSection.accent} p-3 text-quest-teal`}>
              <FolderOpen className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-3xl font-black text-quest-navy">{selectedSection.title}</h2>
            <p className="mt-3 text-sm leading-7 text-quest-muted sm:text-base">{selectedSection.description}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[420px]">
            <div className="rounded-[22px] border border-quest-stroke bg-white/80 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-quest-muted">Saved</p>
              <p className="mt-2 text-3xl font-black text-quest-navy">{selectedItems.length}</p>
            </div>
            <div className="rounded-[22px] border border-quest-stroke bg-white/80 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-quest-muted">Pinned</p>
              <p className="mt-2 text-3xl font-black text-quest-navy">{pinnedCount}</p>
            </div>
            <div className="rounded-[22px] border border-quest-stroke bg-white/80 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-quest-muted">Completed</p>
              <p className="mt-2 text-3xl font-black text-quest-navy">{completedCount}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/resources/${selectedSection.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-quest-teal px-5 py-2.5 text-sm font-bold text-white"
          >
            Open {selectedSection.title}
          </Link>
          <button
            type="button"
            onClick={() => setSelectedSlug(resourceSections[(resourceSections.findIndex((section) => section.slug === selectedSection.slug) + 1) % resourceSections.length]?.slug ?? resourceSections[0].slug)}
            className="inline-flex items-center gap-2 rounded-full border border-quest-stroke bg-white/85 px-5 py-2.5 text-sm font-bold text-quest-navy"
          >
            Next Section
          </button>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {selectedItems.length > 0 ? (
            selectedItems.slice(0, 6).map((item) => (
              <div key={item.id} className="rounded-[24px] border border-quest-stroke bg-white/82 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-black text-quest-navy">{item.name}</h3>
                    <p className="mt-1 text-sm text-quest-muted">{item.category ?? item.provider ?? item.status}</p>
                  </div>
                  {item.pinned ? (
                    <span className="rounded-full bg-[#FFF2D8] px-3 py-1 text-xs font-bold text-[#A97200]">Pinned</span>
                  ) : null}
                </div>
                {item.description ? <p className="mt-4 text-sm leading-6 text-quest-muted">{item.description}</p> : null}
                <div className="mt-4 flex items-center justify-between gap-3 text-xs font-semibold text-quest-muted">
                  <span>{item.status}</span>
                  <span>{item.dateOrTimeline ?? "No timeline yet"}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[24px] border border-dashed border-quest-stroke bg-white/70 px-6 py-14 text-center text-sm text-quest-muted lg:col-span-2 xl:col-span-3">
              No resources saved yet in {selectedSection.title}. Open the section to add your first item.
            </div>
          )}
        </div>
      </GlassPanel>
    </div>
  );
}

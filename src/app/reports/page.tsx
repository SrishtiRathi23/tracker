"use client";

import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";
import { useTrackerStore } from "@/store/useTrackerStore";

export default function ReportsPage() {
  const tasks = useTrackerStore((state) => state.tasks);
  const projects = useTrackerStore((state) => state.projects);
  const applications = useTrackerStore((state) => state.applications);
  const workoutLogs = useTrackerStore((state) => state.workoutLogs);
  const dailyLogs = useTrackerStore((state) => state.dailyLogs);

  const completedTasks = tasks.filter((task) => task.done).length;
  const activeProjects = projects.filter((project) => project.status === "In Progress").length;
  const appliedRoles = applications.filter((application) => application.stage === "Applied").length;
  const completedWorkouts = workoutLogs.filter((log) => log.workoutDone).length;
  const latestLog = dailyLogs.at(-1);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reports"
        title="Keep the weekly review clear, calm, and useful."
        description="This now acts as the first real weekly review page, rolling up progress across tasks, projects, applications, workouts, and recent daily logging."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="barChart3" label="Completed Tasks" value={`${completedTasks}`} detail="A simple output summary from the shared task system." accent="teal" />
        <StatCard iconName="trendingUp" label="Active Projects" value={`${activeProjects}`} detail="Use this as a fast signal for how many builds still need momentum." accent="yellow" />
        <StatCard iconName="flag" label="Applied Roles" value={`${appliedRoles}`} detail="A quick weekly pipeline check for career consistency." accent="coral" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Weekly Review Snapshot" description="A lightweight summary mapped from the master tracker weekly review idea.">
          <div className="grid gap-3">
            <div className="rounded-[20px] border border-quest-stroke bg-white/80 px-4 py-3 text-sm font-medium text-quest-navy">
              Workouts completed: {completedWorkouts}
            </div>
            <div className="rounded-[20px] border border-quest-stroke bg-white/80 px-4 py-3 text-sm font-medium text-quest-navy">
              Total projects tracked: {projects.length}
            </div>
            <div className="rounded-[20px] border border-quest-stroke bg-white/80 px-4 py-3 text-sm font-medium text-quest-navy">
              Applications in pipeline: {applications.length}
            </div>
            <div className="rounded-[20px] border border-quest-stroke bg-white/80 px-4 py-3 text-sm font-medium text-quest-navy">
              Daily logs captured: {dailyLogs.length}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Latest Reflection" description="A quick bridge between daily logging and weekly reporting.">
          {latestLog ? (
            <div className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-quest-muted">{latestLog.date}</p>
              <h2 className="mt-2 text-xl font-black text-quest-navy">{latestLog.topicTask}</h2>
              {latestLog.resource ? <p className="mt-2 text-sm text-quest-muted">Resource: {latestLog.resource}</p> : null}
              {latestLog.tomorrowTopTask ? <p className="mt-3 text-sm leading-6 text-quest-muted">Next focus: {latestLog.tomorrowTopTask}</p> : null}
            </div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-quest-stroke bg-white/65 px-6 py-10 text-center">
              <h3 className="text-lg font-black text-quest-navy">No reflections yet</h3>
              <p className="mt-2 text-sm leading-6 text-quest-muted">Once daily logs are added, your latest reflection will appear here.</p>
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}

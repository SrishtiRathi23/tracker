import type { TrackerSnapshot } from "@/types/tracker";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isArray(value: unknown) {
  return Array.isArray(value);
}

export function isTrackerSnapshot(value: unknown): value is TrackerSnapshot {
  if (!isObject(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    isArray(candidate.tasks) &&
    isArray(candidate.dailyLogs) &&
    isArray(candidate.learningTopics) &&
    isArray(candidate.aiRoadmap) &&
    isArray(candidate.phaseOverview) &&
    isArray(candidate.weeklyReviews) &&
    isArray(candidate.networkingContacts) &&
    isArray(candidate.offerFramework) &&
    isArray(candidate.dsaProblems) &&
    isArray(candidate.projects) &&
    isArray(candidate.applications) &&
    isArray(candidate.revisionItems) &&
    isArray(candidate.mockInterviews) &&
    isArray(candidate.workoutLogs) &&
    isArray(candidate.resources) &&
    isArray(candidate.socialActivities) &&
    isArray(candidate.codingActivities) &&
    isObject(candidate.userStats) &&
    isObject(candidate.settings)
  );
}

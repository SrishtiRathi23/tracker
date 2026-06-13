import { getDb } from "@/lib/db";
import { createId } from "@/lib/ids";
import { defaultSettings, emptySnapshot, emptyUserStats, sampleSnapshot } from "@/lib/seed";
import type {
  AIRoadmapTopic,
  AIRoadmapTopicDraft,
  AppSettings,
  Application,
  ApplicationDraft,
  CodingActivity,
  CodingActivityDraft,
  DailyLog,
  DailyLogDraft,
  DSAProblem,
  DSAProblemDraft,
  LearningTopic,
  LearningTopicDraft,
  MockInterview,
  MockInterviewDraft,
  NetworkingContact,
  NetworkingContactDraft,
  OfferFrameworkEntry,
  OfferFrameworkEntryDraft,
  PhaseOverviewItem,
  PhaseOverviewItemDraft,
  Project,
  ProjectDraft,
  ResourceItem,
  ResourceItemDraft,
  RevisionItem,
  RevisionItemDraft,
  SocialActivity,
  SocialActivityDraft,
  Task,
  TaskDraft,
  TrackerSnapshot,
  UserStats
  ,
  WeeklyReviewItem,
  WeeklyReviewItemDraft,
  WorkoutLog,
  WorkoutLogDraft
} from "@/types/tracker";

export type SyncPort = {
  pushSnapshot: (snapshot: TrackerSnapshot) => Promise<void>;
  pullSnapshot: () => Promise<TrackerSnapshot | null>;
};

export const noopSyncPort: SyncPort = {
  async pushSnapshot() {},
  async pullSnapshot() {
    return null;
  }
};

export async function loadSampleSnapshot() {
  const db = getDb();

  await db.transaction("rw", [
    db.tasks,
    db.dailyLogs,
    db.learningTopics,
    db.aiRoadmap,
    db.phaseOverview,
    db.weeklyReviews,
    db.networkingContacts,
    db.offerFramework,
    db.dsaProblems,
    db.projects,
    db.applications,
    db.revisionItems,
    db.mockInterviews,
    db.workoutLogs,
    db.resources,
    db.socialActivities,
    db.codingActivities,
    db.userStats,
    db.settings
  ], async () => {
      await db.tasks.clear();
      await db.dailyLogs.clear();
      await db.learningTopics.clear();
      await db.aiRoadmap.clear();
      await db.phaseOverview.clear();
      await db.weeklyReviews.clear();
      await db.networkingContacts.clear();
      await db.offerFramework.clear();
      await db.dsaProblems.clear();
      await db.projects.clear();
      await db.applications.clear();
      await db.revisionItems.clear();
      await db.mockInterviews.clear();
      await db.workoutLogs.clear();
      await db.resources.clear();
      await db.socialActivities.clear();
      await db.codingActivities.clear();
      await db.userStats.clear();
      await db.settings.clear();

      await db.tasks.bulkPut(sampleSnapshot.tasks);
      await db.dailyLogs.bulkPut(sampleSnapshot.dailyLogs);
      await db.learningTopics.bulkPut(sampleSnapshot.learningTopics);
      await db.aiRoadmap.bulkPut(sampleSnapshot.aiRoadmap);
      await db.phaseOverview.bulkPut(sampleSnapshot.phaseOverview);
      await db.weeklyReviews.bulkPut(sampleSnapshot.weeklyReviews);
      await db.networkingContacts.bulkPut(sampleSnapshot.networkingContacts);
      await db.offerFramework.bulkPut(sampleSnapshot.offerFramework);
      await db.dsaProblems.bulkPut(sampleSnapshot.dsaProblems);
      await db.projects.bulkPut(sampleSnapshot.projects);
      await db.applications.bulkPut(sampleSnapshot.applications);
      await db.revisionItems.bulkPut(sampleSnapshot.revisionItems);
      await db.mockInterviews.bulkPut(sampleSnapshot.mockInterviews);
      await db.workoutLogs.bulkPut(sampleSnapshot.workoutLogs);
      await db.resources.bulkPut(sampleSnapshot.resources);
      await db.socialActivities.bulkPut(sampleSnapshot.socialActivities);
      await db.codingActivities.bulkPut(sampleSnapshot.codingActivities);
      await db.userStats.put(sampleSnapshot.userStats);
      await db.settings.put(sampleSnapshot.settings);
    });

  return getTrackerSnapshot();
}

export async function getTrackerSnapshot(): Promise<TrackerSnapshot> {
  const db = getDb();

  const [
    tasks,
    dailyLogs,
    learningTopics,
    aiRoadmap,
    phaseOverview,
    weeklyReviews,
    networkingContacts,
    offerFramework,
    dsaProblems,
    projects,
    applications,
    revisionItems,
    mockInterviews,
    workoutLogs,
    resources,
    socialActivities,
    codingActivities,
    userStats,
    settings
  ] = await Promise.all([
    db.tasks.toArray(),
    db.dailyLogs.toArray(),
    db.learningTopics.toArray(),
    db.aiRoadmap.toArray(),
    db.phaseOverview.toArray(),
    db.weeklyReviews.toArray(),
    db.networkingContacts.toArray(),
    db.offerFramework.toArray(),
    db.dsaProblems.toArray(),
    db.projects.toArray(),
    db.applications.toArray(),
    db.revisionItems.toArray(),
    db.mockInterviews.toArray(),
    db.workoutLogs.toArray(),
    db.resources.toArray(),
    db.socialActivities.toArray(),
    db.codingActivities.toArray(),
    db.userStats.get("primary"),
    db.settings.get("primary")
  ]);

  return {
    tasks,
    dailyLogs,
    learningTopics,
    aiRoadmap,
    phaseOverview,
    weeklyReviews,
    networkingContacts,
    offerFramework,
    dsaProblems,
    projects,
    applications,
    revisionItems,
    mockInterviews,
    workoutLogs,
    resources,
    socialActivities,
    codingActivities,
    userStats: userStats ?? emptyUserStats,
    settings: settings ?? defaultSettings
  };
}

export async function updateTask(task: Task) {
  const db = getDb();
  await db.tasks.put(task);
}

export async function createTask(draft: TaskDraft) {
  const db = getDb();
  const now = new Date().toISOString();

  const task: Task = {
    id: createId("task"),
    title: draft.title,
    type: draft.type,
    date: draft.date,
    progress: 0,
    target: draft.target,
    status: "Planned",
    done: false,
    notes: draft.notes,
    xpReward: draft.xpReward ?? 40,
    createdAt: now,
    updatedAt: now
  };

  await db.tasks.put(task);
  return task;
}

export async function removeTask(taskId: string) {
  const db = getDb();
  await db.tasks.delete(taskId);
}

export async function createDailyLog(draft: DailyLogDraft) {
  const db = getDb();
  const log: DailyLog = {
    id: createId("daily"),
    date: draft.date,
    day: draft.day,
    phase: draft.phase,
    topicTask: draft.topicTask,
    resource: draft.resource,
    hours: draft.hours,
    codeWritten: draft.codeWritten,
    understood: draft.understood,
    confusedAbout: draft.confusedAbout,
    fixedBy: draft.fixedBy,
    tomorrowTopTask: draft.tomorrowTopTask,
    streak: draft.streak
  };

  await db.dailyLogs.put(log);
  return log;
}

export async function updateDailyLog(log: DailyLog) {
  const db = getDb();
  await db.dailyLogs.put(log);
}

export async function removeDailyLog(logId: string) {
  const db = getDb();
  await db.dailyLogs.delete(logId);
}

export async function createLearningTopic(draft: LearningTopicDraft) {
  const db = getDb();
  const topic: LearningTopic = {
    id: createId("learning"),
    track: draft.track,
    topic: draft.topic,
    subtopics: draft.subtopics,
    resource: draft.resource,
    status: draft.status ?? "Planned",
    confidence: draft.confidence,
    link: draft.link,
    notes: draft.notes
  };

  await db.learningTopics.put(topic);
  return topic;
}

export async function updateLearningTopic(topic: LearningTopic) {
  const db = getDb();
  await db.learningTopics.put(topic);
}

export async function removeLearningTopic(topicId: string) {
  const db = getDb();
  await db.learningTopics.delete(topicId);
}

export async function createRoadmapTopic(draft: AIRoadmapTopicDraft) {
  const db = getDb();
  const topic: AIRoadmapTopic = {
    id: createId("roadmap"),
    phase: draft.phase,
    month: draft.month,
    section: draft.section,
    topic: draft.topic,
    keySubtopics: draft.keySubtopics,
    status: draft.status ?? "Not Started",
    confidence: draft.confidence ?? 0,
    proofOfLearning: draft.proofOfLearning,
    dateDone: draft.dateDone,
    notes: draft.notes
  };

  await db.aiRoadmap.put(topic);
  return topic;
}

export async function updateRoadmapTopic(topic: AIRoadmapTopic) {
  const db = getDb();
  await db.aiRoadmap.put(topic);
}

export async function removeRoadmapTopic(topicId: string) {
  const db = getDb();
  await db.aiRoadmap.delete(topicId);
}

export async function createPhaseOverviewItem(draft: PhaseOverviewItemDraft) {
  const db = getDb();
  const item: PhaseOverviewItem = {
    id: createId("phase"),
    phase: draft.phase,
    period: draft.period,
    duration: draft.duration,
    focus: draft.focus,
    keyDeliverable: draft.keyDeliverable,
    status: draft.status ?? "Planned",
    percentDone: draft.percentDone ?? 0,
    notes: draft.notes
  };

  await db.phaseOverview.put(item);
  return item;
}

export async function updatePhaseOverviewItem(item: PhaseOverviewItem) {
  const db = getDb();
  await db.phaseOverview.put(item);
}

export async function removePhaseOverviewItem(itemId: string) {
  const db = getDb();
  await db.phaseOverview.delete(itemId);
}

export async function createWeeklyReview(draft: WeeklyReviewItemDraft) {
  const db = getDb();
  const item: WeeklyReviewItem = {
    id: createId("review"),
    week: draft.week,
    weekOf: draft.weekOf,
    phase: draft.phase,
    hoursStudied: draft.hoursStudied,
    dsaSolved: draft.dsaSolved,
    topicsDone: draft.topicsDone,
    whatIBuilt: draft.whatIBuilt,
    biggestWin: draft.biggestWin,
    biggestBlocker: draft.biggestBlocker,
    fixPlan: draft.fixPlan
  };

  await db.weeklyReviews.put(item);
  return item;
}

export async function updateWeeklyReview(item: WeeklyReviewItem) {
  const db = getDb();
  await db.weeklyReviews.put(item);
}

export async function removeWeeklyReview(itemId: string) {
  const db = getDb();
  await db.weeklyReviews.delete(itemId);
}

export async function createNetworkingContact(draft: NetworkingContactDraft) {
  const db = getDb();
  const item: NetworkingContact = {
    id: createId("network"),
    name: draft.name,
    roleCompany: draft.roleCompany,
    platform: draft.platform,
    profileUrl: draft.profileUrl,
    firstContact: draft.firstContact,
    howConnected: draft.howConnected,
    status: draft.status ?? "Planned",
    lastInteraction: draft.lastInteraction,
    nextAction: draft.nextAction,
    notes: draft.notes
  };

  await db.networkingContacts.put(item);
  return item;
}

export async function updateNetworkingContact(item: NetworkingContact) {
  const db = getDb();
  await db.networkingContacts.put(item);
}

export async function removeNetworkingContact(itemId: string) {
  const db = getDb();
  await db.networkingContacts.delete(itemId);
}

export async function createOfferFrameworkEntry(draft: OfferFrameworkEntryDraft) {
  const db = getDb();
  const item: OfferFrameworkEntry = {
    id: createId("offer"),
    area: draft.area,
    content: draft.content
  };

  await db.offerFramework.put(item);
  return item;
}

export async function updateOfferFrameworkEntry(item: OfferFrameworkEntry) {
  const db = getDb();
  await db.offerFramework.put(item);
}

export async function removeOfferFrameworkEntry(itemId: string) {
  const db = getDb();
  await db.offerFramework.delete(itemId);
}

export async function createDsaProblem(draft: DSAProblemDraft) {
  const db = getDb();
  const item: DSAProblem = {
    id: createId("dsa"),
    number: draft.number,
    category: draft.category,
    problemName: draft.problemName,
    difficulty: draft.difficulty,
    status: draft.status ?? "Not Started",
    dateSolved: draft.dateSolved,
    canRedoCold: draft.canRedoCold,
    timeMin: draft.timeMin,
    keyInsight: draft.keyInsight,
    nextReview: draft.nextReview,
    link: draft.link,
    xp: draft.xp ?? (draft.difficulty === "Easy" ? 20 : draft.difficulty === "Hard" ? 55 : 35)
  };

  await db.dsaProblems.put(item);
  return item;
}

export async function updateDsaProblem(item: DSAProblem) {
  const db = getDb();
  await db.dsaProblems.put(item);
}

export async function removeDsaProblem(itemId: string) {
  const db = getDb();
  await db.dsaProblems.delete(itemId);
}

export async function createProject(draft: ProjectDraft) {
  const db = getDb();
  const item: Project = {
    id: createId("project"),
    name: draft.name,
    phase: draft.phase,
    category: draft.category,
    problemSolved: draft.problemSolved,
    techStack: draft.techStack ?? [],
    status: draft.status ?? "Planned",
    githubUrl: draft.githubUrl,
    liveUrl: draft.liveUrl,
    readmeDone: draft.readmeDone,
    completionPercent: draft.completionPercent ?? 0,
    notesBlockers: draft.notesBlockers
  };

  await db.projects.put(item);
  return item;
}

export async function updateProject(item: Project) {
  const db = getDb();
  await db.projects.put(item);
}

export async function removeProject(itemId: string) {
  const db = getDb();
  await db.projects.delete(itemId);
}

export async function createApplication(draft: ApplicationDraft) {
  const db = getDb();
  const item: Application = {
    id: createId("application"),
    company: draft.company,
    role: draft.role,
    stage: draft.stage,
    fundingStage: draft.fundingStage,
    appliedDate: draft.appliedDate,
    source: draft.source,
    platform: draft.platform,
    jobType: draft.jobType,
    locationRemote: draft.locationRemote,
    appliedVia: draft.appliedVia,
    status: draft.status,
    response: draft.response,
    interviewDate: draft.interviewDate,
    round: draft.round,
    outcome: draft.outcome,
    followUpDate: draft.followUpDate,
    notes: draft.notes,
    link: draft.link
  };

  await db.applications.put(item);
  return item;
}

export async function updateApplication(item: Application) {
  const db = getDb();
  await db.applications.put(item);
}

export async function removeApplication(itemId: string) {
  const db = getDb();
  await db.applications.delete(itemId);
}

export async function createRevisionItem(draft: RevisionItemDraft) {
  const db = getDb();
  const item: RevisionItem = {
    id: createId("revision"),
    concept: draft.concept,
    category: draft.category,
    firstLearned: draft.firstLearned,
    confidence: draft.confidence ?? 0,
    lastReviewed: draft.lastReviewed,
    nextReviewDue: draft.nextReviewDue,
    notes: draft.notes,
    status: draft.status ?? "Planned"
  };

  await db.revisionItems.put(item);
  return item;
}

export async function updateRevisionItem(item: RevisionItem) {
  const db = getDb();
  await db.revisionItems.put(item);
}

export async function removeRevisionItem(itemId: string) {
  const db = getDb();
  await db.revisionItems.delete(itemId);
}

export async function createMockInterview(draft: MockInterviewDraft) {
  const db = getDb();
  const item: MockInterview = {
    id: createId("mock"),
    date: draft.date,
    type: draft.type,
    partnerPlatform: draft.partnerPlatform,
    topicsCovered: draft.topicsCovered ?? [],
    score: draft.score ?? 0,
    wentWell: draft.wentWell,
    bombed: draft.bombed,
    fixByNextSession: draft.fixByNextSession,
    done: draft.done ?? false,
    nextMockDate: draft.nextMockDate
  };

  await db.mockInterviews.put(item);
  return item;
}

export async function updateMockInterview(item: MockInterview) {
  const db = getDb();
  await db.mockInterviews.put(item);
}

export async function removeMockInterview(itemId: string) {
  const db = getDb();
  await db.mockInterviews.delete(itemId);
}

export async function createWorkoutLog(draft: WorkoutLogDraft) {
  const db = getDb();
  const item: WorkoutLog = {
    id: createId("workout"),
    date: draft.date,
    day: draft.day,
    workoutDone: draft.workoutDone ?? false,
    caloriesConsumed: draft.caloriesConsumed,
    currentWeightKg: draft.currentWeightKg,
    notes: draft.notes
  };

  await db.workoutLogs.put(item);
  return item;
}

export async function updateWorkoutLog(item: WorkoutLog) {
  const db = getDb();
  await db.workoutLogs.put(item);
}

export async function removeWorkoutLog(itemId: string) {
  const db = getDb();
  await db.workoutLogs.delete(itemId);
}

export async function createResourceItem(draft: ResourceItemDraft) {
  const db = getDb();
  const resource: ResourceItem = {
    id: createId("resource"),
    section: draft.section,
    name: draft.name,
    category: draft.category,
    provider: draft.provider,
    description: draft.description,
    note: draft.note,
    dateOrTimeline: draft.dateOrTimeline,
    status: draft.status ?? "Saved",
    link: draft.link,
    pinned: draft.pinned ?? false
  };

  await db.resources.put(resource);
  return resource;
}

export async function updateResourceItem(resource: ResourceItem) {
  const db = getDb();
  await db.resources.put(resource);
}

export async function removeResourceItem(resourceId: string) {
  const db = getDb();
  await db.resources.delete(resourceId);
}

export async function createSocialActivity(draft: SocialActivityDraft) {
  const db = getDb();
  const item: SocialActivity = {
    id: createId("social"),
    platform: draft.platform,
    date: draft.date,
    metricType: draft.metricType,
    value: draft.value,
    description: draft.description,
    link: draft.link
  };

  await db.socialActivities.put(item);
  return item;
}

export async function updateSocialActivity(item: SocialActivity) {
  const db = getDb();
  await db.socialActivities.put(item);
}

export async function removeSocialActivity(itemId: string) {
  const db = getDb();
  await db.socialActivities.delete(itemId);
}

export async function createCodingActivity(draft: CodingActivityDraft) {
  const db = getDb();
  const item: CodingActivity = {
    id: createId("coding"),
    platform: draft.platform,
    date: draft.date,
    solvedCount: draft.solvedCount,
    rating: draft.rating,
    difficulty: draft.difficulty,
    title: draft.title,
    link: draft.link
  };

  await db.codingActivities.put(item);
  return item;
}

export async function updateCodingActivity(item: CodingActivity) {
  const db = getDb();
  await db.codingActivities.put(item);
}

export async function removeCodingActivity(itemId: string) {
  const db = getDb();
  await db.codingActivities.delete(itemId);
}

export async function upsertSettings(settings: AppSettings) {
  const db = getDb();
  await db.settings.put(settings);
}

export async function upsertUserStats(stats: UserStats) {
  const db = getDb();
  await db.userStats.put(stats);
}

export async function exportSnapshot() {
  return getTrackerSnapshot();
}

export async function importSnapshot(snapshot: TrackerSnapshot) {
  const db = getDb();

  await db.transaction("rw", [
    db.tasks,
    db.dailyLogs,
    db.learningTopics,
    db.aiRoadmap,
    db.phaseOverview,
    db.weeklyReviews,
    db.networkingContacts,
    db.offerFramework,
    db.dsaProblems,
    db.projects,
    db.applications,
    db.revisionItems,
    db.mockInterviews,
    db.workoutLogs,
    db.resources,
    db.socialActivities,
    db.codingActivities,
    db.userStats,
    db.settings
  ], async () => {
    await Promise.all([
      db.tasks.clear(),
      db.dailyLogs.clear(),
      db.learningTopics.clear(),
      db.aiRoadmap.clear(),
      db.phaseOverview.clear(),
      db.weeklyReviews.clear(),
      db.networkingContacts.clear(),
      db.offerFramework.clear(),
      db.dsaProblems.clear(),
      db.projects.clear(),
      db.applications.clear(),
      db.revisionItems.clear(),
      db.mockInterviews.clear(),
      db.workoutLogs.clear(),
      db.resources.clear(),
      db.socialActivities.clear(),
      db.codingActivities.clear(),
      db.userStats.clear(),
      db.settings.clear()
    ]);

    await db.tasks.bulkPut(snapshot.tasks);
    await db.dailyLogs.bulkPut(snapshot.dailyLogs);
    await db.learningTopics.bulkPut(snapshot.learningTopics);
    await db.aiRoadmap.bulkPut(snapshot.aiRoadmap);
    await db.phaseOverview.bulkPut(snapshot.phaseOverview);
    await db.weeklyReviews.bulkPut(snapshot.weeklyReviews);
    await db.networkingContacts.bulkPut(snapshot.networkingContacts);
    await db.offerFramework.bulkPut(snapshot.offerFramework);
    await db.dsaProblems.bulkPut(snapshot.dsaProblems);
    await db.projects.bulkPut(snapshot.projects);
    await db.applications.bulkPut(snapshot.applications);
    await db.revisionItems.bulkPut(snapshot.revisionItems);
    await db.mockInterviews.bulkPut(snapshot.mockInterviews);
    await db.workoutLogs.bulkPut(snapshot.workoutLogs);
    await db.resources.bulkPut(snapshot.resources);
    await db.socialActivities.bulkPut(snapshot.socialActivities);
    await db.codingActivities.bulkPut(snapshot.codingActivities);
    await db.userStats.put(snapshot.userStats);
    await db.settings.put(snapshot.settings);
  });
}

export async function resetSnapshotToEmpty() {
  await importSnapshot(emptySnapshot);
  return getTrackerSnapshot();
}

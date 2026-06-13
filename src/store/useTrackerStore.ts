"use client";

import { create } from "zustand";

import {
  createApplication,
  createCodingActivity,
  createDailyLog,
  createDsaProblem,
  createLearningTopic,
  createMockInterview,
  createNetworkingContact,
  createOfferFrameworkEntry,
  createPhaseOverviewItem,
  createProject,
  createResourceItem,
  createRevisionItem,
  createRoadmapTopic,
  createSocialActivity,
  createTask,
  createWeeklyReview,
  createWorkoutLog,
  exportSnapshot,
  getTrackerSnapshot,
  importSnapshot,
  loadSampleSnapshot,
  removeApplication,
  removeCodingActivity,
  removeDailyLog,
  removeDsaProblem,
  removeLearningTopic,
  removeMockInterview,
  removeNetworkingContact,
  removeOfferFrameworkEntry,
  removePhaseOverviewItem,
  removeProject,
  removeResourceItem,
  removeRevisionItem,
  removeRoadmapTopic,
  removeSocialActivity,
  removeTask,
  removeWeeklyReview,
  removeWorkoutLog,
  resetSnapshotToEmpty,
  updateApplication,
  updateCodingActivity,
  updateDailyLog,
  updateDsaProblem,
  updateLearningTopic,
  updateMockInterview,
  updateNetworkingContact,
  updateOfferFrameworkEntry,
  updatePhaseOverviewItem,
  updateProject,
  updateResourceItem,
  updateRevisionItem,
  updateRoadmapTopic,
  updateSocialActivity,
  updateTask,
  updateWeeklyReview,
  updateWorkoutLog,
  upsertUserStats
} from "@/lib/tracker-repository";
import { emptySnapshot } from "@/lib/seed";
import type {
  AIRoadmapTopic,
  AIRoadmapTopicDraft,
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
  WeeklyReviewItem,
  WeeklyReviewItemDraft,
  WorkoutLog,
  WorkoutLogDraft,
  UserStats
} from "@/types/tracker";

type TrackerState = TrackerSnapshot & {
  isBootstrapping: boolean;
  isHydrated: boolean;
  bootstrapError?: string;
  boot: () => Promise<void>;
  addTask: (draft: TaskDraft) => Promise<void>;
  updateTaskItem: (task: Task) => Promise<void>;
  addDailyLog: (draft: DailyLogDraft) => Promise<void>;
  updateDailyLogItem: (log: DailyLog) => Promise<void>;
  deleteDailyLog: (logId: string) => Promise<void>;
  addLearningTopic: (draft: LearningTopicDraft) => Promise<void>;
  updateLearningTopicItem: (topic: LearningTopic) => Promise<void>;
  deleteLearningTopic: (topicId: string) => Promise<void>;
  addRoadmapTopic: (draft: AIRoadmapTopicDraft) => Promise<void>;
  updateRoadmapTopicItem: (topic: AIRoadmapTopic) => Promise<void>;
  deleteRoadmapTopic: (topicId: string) => Promise<void>;
  addPhaseOverviewItem: (draft: PhaseOverviewItemDraft) => Promise<void>;
  updatePhaseOverviewRecord: (item: PhaseOverviewItem) => Promise<void>;
  deletePhaseOverviewItem: (itemId: string) => Promise<void>;
  addWeeklyReviewItem: (draft: WeeklyReviewItemDraft) => Promise<void>;
  updateWeeklyReviewItem: (item: WeeklyReviewItem) => Promise<void>;
  deleteWeeklyReviewItem: (itemId: string) => Promise<void>;
  addNetworkingContact: (draft: NetworkingContactDraft) => Promise<void>;
  updateNetworkingContactItem: (item: NetworkingContact) => Promise<void>;
  deleteNetworkingContact: (itemId: string) => Promise<void>;
  addOfferFrameworkEntry: (draft: OfferFrameworkEntryDraft) => Promise<void>;
  updateOfferFrameworkItem: (item: OfferFrameworkEntry) => Promise<void>;
  deleteOfferFrameworkEntry: (itemId: string) => Promise<void>;
  addDsaProblem: (draft: DSAProblemDraft) => Promise<void>;
  updateDsaProblemItem: (item: DSAProblem) => Promise<void>;
  deleteDsaProblem: (itemId: string) => Promise<void>;
  addProject: (draft: ProjectDraft) => Promise<void>;
  updateProjectItem: (item: Project) => Promise<void>;
  deleteProject: (itemId: string) => Promise<void>;
  addApplication: (draft: ApplicationDraft) => Promise<void>;
  updateApplicationItem: (item: Application) => Promise<void>;
  deleteApplication: (itemId: string) => Promise<void>;
  addRevisionItem: (draft: RevisionItemDraft) => Promise<void>;
  updateRevisionItemRecord: (item: RevisionItem) => Promise<void>;
  deleteRevisionItem: (itemId: string) => Promise<void>;
  addMockInterview: (draft: MockInterviewDraft) => Promise<void>;
  updateMockInterviewItem: (item: MockInterview) => Promise<void>;
  deleteMockInterview: (itemId: string) => Promise<void>;
  addWorkoutLog: (draft: WorkoutLogDraft) => Promise<void>;
  updateWorkoutLogItem: (item: WorkoutLog) => Promise<void>;
  deleteWorkoutLog: (itemId: string) => Promise<void>;
  addResourceItem: (draft: ResourceItemDraft) => Promise<void>;
  updateResource: (resource: ResourceItem) => Promise<void>;
  deleteResource: (resourceId: string) => Promise<void>;
  addSocialActivity: (draft: SocialActivityDraft) => Promise<void>;
  updateSocialActivityItem: (item: SocialActivity) => Promise<void>;
  deleteSocialActivity: (itemId: string) => Promise<void>;
  addCodingActivity: (draft: CodingActivityDraft) => Promise<void>;
  updateCodingActivityItem: (item: CodingActivity) => Promise<void>;
  deleteCodingActivity: (itemId: string) => Promise<void>;
  toggleTaskDone: (taskId: string) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  exportData: () => Promise<TrackerSnapshot>;
  importData: (snapshot: TrackerSnapshot) => Promise<void>;
  resetData: () => Promise<void>;
  loadSampleData: () => Promise<void>;
};

function recomputeStats(tasks: Task[], current: UserStats): UserStats {
  const completedTasks = tasks.filter((task) => task.done);
  const xp = completedTasks.reduce((sum, task) => sum + task.xpReward, 0);
  const questsDone = completedTasks.length;
  const level = xp > 0 ? Math.max(1, Math.floor(xp / 250)) : 0;

  return {
    ...current,
    xp,
    level,
    questsDone,
    streak: questsDone > 0 ? Math.max(current.streak, 1) : 0,
    lastActiveDate: questsDone > 0 ? new Date().toISOString().slice(0, 10) : current.lastActiveDate
  };
}

export const useTrackerStore = create<TrackerState>((set, get) => ({
  ...emptySnapshot,
  isBootstrapping: true,
  isHydrated: false,
  bootstrapError: undefined,
  boot: async () => {
    if (get().isHydrated) {
      return;
    }

    set({ isBootstrapping: true, bootstrapError: undefined });

    try {
      const snapshot = await getTrackerSnapshot();
      set({
        ...snapshot,
        isHydrated: true,
        isBootstrapping: false
      });
    } catch (error) {
      set({
        bootstrapError: error instanceof Error ? error.message : "Failed to load tracker data.",
        isBootstrapping: false
      });
    }
  },
  addTask: async (draft) => {
    const task = await createTask(draft);
    set({
      tasks: [task, ...get().tasks]
    });
  },
  updateTaskItem: async (task) => {
    const nextTasks = get().tasks.map((item) => (item.id === task.id ? task : item));
    const nextStats = recomputeStats(nextTasks, get().userStats);

    set({
      tasks: nextTasks,
      userStats: nextStats
    });

    await Promise.all([updateTask(task), upsertUserStats(nextStats)]);
  },
  addDailyLog: async (draft) => {
    const log = await createDailyLog(draft);
    set({
      dailyLogs: [log, ...get().dailyLogs]
    });
  },
  updateDailyLogItem: async (log) => {
    set({
      dailyLogs: get().dailyLogs.map((item) => (item.id === log.id ? log : item))
    });
    await updateDailyLog(log);
  },
  deleteDailyLog: async (logId) => {
    set({
      dailyLogs: get().dailyLogs.filter((item) => item.id !== logId)
    });
    await removeDailyLog(logId);
  },
  addLearningTopic: async (draft) => {
    const topic = await createLearningTopic(draft);
    set({
      learningTopics: [topic, ...get().learningTopics]
    });
  },
  updateLearningTopicItem: async (topic) => {
    set({
      learningTopics: get().learningTopics.map((item) => (item.id === topic.id ? topic : item))
    });
    await updateLearningTopic(topic);
  },
  deleteLearningTopic: async (topicId) => {
    set({
      learningTopics: get().learningTopics.filter((item) => item.id !== topicId)
    });
    await removeLearningTopic(topicId);
  },
  addRoadmapTopic: async (draft) => {
    const topic = await createRoadmapTopic(draft);
    set({
      aiRoadmap: [topic, ...get().aiRoadmap]
    });
  },
  updateRoadmapTopicItem: async (topic) => {
    set({
      aiRoadmap: get().aiRoadmap.map((item) => (item.id === topic.id ? topic : item))
    });
    await updateRoadmapTopic(topic);
  },
  deleteRoadmapTopic: async (topicId) => {
    set({
      aiRoadmap: get().aiRoadmap.filter((item) => item.id !== topicId)
    });
    await removeRoadmapTopic(topicId);
  },
  addPhaseOverviewItem: async (draft) => {
    const item = await createPhaseOverviewItem(draft);
    set({
      phaseOverview: [item, ...get().phaseOverview]
    });
  },
  updatePhaseOverviewRecord: async (item) => {
    set({
      phaseOverview: get().phaseOverview.map((current) => (current.id === item.id ? item : current))
    });
    await updatePhaseOverviewItem(item);
  },
  deletePhaseOverviewItem: async (itemId) => {
    set({
      phaseOverview: get().phaseOverview.filter((item) => item.id !== itemId)
    });
    await removePhaseOverviewItem(itemId);
  },
  addWeeklyReviewItem: async (draft) => {
    const item = await createWeeklyReview(draft);
    set({
      weeklyReviews: [item, ...get().weeklyReviews]
    });
  },
  updateWeeklyReviewItem: async (item) => {
    set({
      weeklyReviews: get().weeklyReviews.map((current) => (current.id === item.id ? item : current))
    });
    await updateWeeklyReview(item);
  },
  deleteWeeklyReviewItem: async (itemId) => {
    set({
      weeklyReviews: get().weeklyReviews.filter((item) => item.id !== itemId)
    });
    await removeWeeklyReview(itemId);
  },
  addNetworkingContact: async (draft) => {
    const item = await createNetworkingContact(draft);
    set({
      networkingContacts: [item, ...get().networkingContacts]
    });
  },
  updateNetworkingContactItem: async (item) => {
    set({
      networkingContacts: get().networkingContacts.map((current) => (current.id === item.id ? item : current))
    });
    await updateNetworkingContact(item);
  },
  deleteNetworkingContact: async (itemId) => {
    set({
      networkingContacts: get().networkingContacts.filter((item) => item.id !== itemId)
    });
    await removeNetworkingContact(itemId);
  },
  addOfferFrameworkEntry: async (draft) => {
    const item = await createOfferFrameworkEntry(draft);
    set({
      offerFramework: [item, ...get().offerFramework]
    });
  },
  updateOfferFrameworkItem: async (item) => {
    set({
      offerFramework: get().offerFramework.map((current) => (current.id === item.id ? item : current))
    });
    await updateOfferFrameworkEntry(item);
  },
  deleteOfferFrameworkEntry: async (itemId) => {
    set({
      offerFramework: get().offerFramework.filter((item) => item.id !== itemId)
    });
    await removeOfferFrameworkEntry(itemId);
  },
  addDsaProblem: async (draft) => {
    const item = await createDsaProblem(draft);
    set({
      dsaProblems: [item, ...get().dsaProblems]
    });
  },
  updateDsaProblemItem: async (item) => {
    set({
      dsaProblems: get().dsaProblems.map((current) => (current.id === item.id ? item : current))
    });
    await updateDsaProblem(item);
  },
  deleteDsaProblem: async (itemId) => {
    set({
      dsaProblems: get().dsaProblems.filter((item) => item.id !== itemId)
    });
    await removeDsaProblem(itemId);
  },
  addProject: async (draft) => {
    const item = await createProject(draft);
    set({
      projects: [item, ...get().projects]
    });
  },
  updateProjectItem: async (item) => {
    set({
      projects: get().projects.map((current) => (current.id === item.id ? item : current))
    });
    await updateProject(item);
  },
  deleteProject: async (itemId) => {
    set({
      projects: get().projects.filter((item) => item.id !== itemId)
    });
    await removeProject(itemId);
  },
  addApplication: async (draft) => {
    const item = await createApplication(draft);
    set({
      applications: [item, ...get().applications]
    });
  },
  updateApplicationItem: async (item) => {
    set({
      applications: get().applications.map((current) => (current.id === item.id ? item : current))
    });
    await updateApplication(item);
  },
  deleteApplication: async (itemId) => {
    set({
      applications: get().applications.filter((item) => item.id !== itemId)
    });
    await removeApplication(itemId);
  },
  addRevisionItem: async (draft) => {
    const item = await createRevisionItem(draft);
    set({
      revisionItems: [item, ...get().revisionItems]
    });
  },
  updateRevisionItemRecord: async (item) => {
    set({
      revisionItems: get().revisionItems.map((current) => (current.id === item.id ? item : current))
    });
    await updateRevisionItem(item);
  },
  deleteRevisionItem: async (itemId) => {
    set({
      revisionItems: get().revisionItems.filter((item) => item.id !== itemId)
    });
    await removeRevisionItem(itemId);
  },
  addMockInterview: async (draft) => {
    const item = await createMockInterview(draft);
    set({
      mockInterviews: [item, ...get().mockInterviews]
    });
  },
  updateMockInterviewItem: async (item) => {
    set({
      mockInterviews: get().mockInterviews.map((current) => (current.id === item.id ? item : current))
    });
    await updateMockInterview(item);
  },
  deleteMockInterview: async (itemId) => {
    set({
      mockInterviews: get().mockInterviews.filter((item) => item.id !== itemId)
    });
    await removeMockInterview(itemId);
  },
  addWorkoutLog: async (draft) => {
    const item = await createWorkoutLog(draft);
    set({
      workoutLogs: [item, ...get().workoutLogs]
    });
  },
  updateWorkoutLogItem: async (item) => {
    set({
      workoutLogs: get().workoutLogs.map((current) => (current.id === item.id ? item : current))
    });
    await updateWorkoutLog(item);
  },
  deleteWorkoutLog: async (itemId) => {
    set({
      workoutLogs: get().workoutLogs.filter((item) => item.id !== itemId)
    });
    await removeWorkoutLog(itemId);
  },
  addResourceItem: async (draft) => {
    const resource = await createResourceItem(draft);
    set({
      resources: [resource, ...get().resources]
    });
  },
  updateResource: async (resource) => {
    set({
      resources: get().resources.map((item) => (item.id === resource.id ? resource : item))
    });
    await updateResourceItem(resource);
  },
  deleteResource: async (resourceId) => {
    set({
      resources: get().resources.filter((item) => item.id !== resourceId)
    });
    await removeResourceItem(resourceId);
  },
  addSocialActivity: async (draft) => {
    const item = await createSocialActivity(draft);
    set({
      socialActivities: [item, ...get().socialActivities]
    });
  },
  updateSocialActivityItem: async (item) => {
    set({
      socialActivities: get().socialActivities.map((current) => (current.id === item.id ? item : current))
    });
    await updateSocialActivity(item);
  },
  deleteSocialActivity: async (itemId) => {
    set({
      socialActivities: get().socialActivities.filter((item) => item.id !== itemId)
    });
    await removeSocialActivity(itemId);
  },
  addCodingActivity: async (draft) => {
    const item = await createCodingActivity(draft);
    set({
      codingActivities: [item, ...get().codingActivities]
    });
  },
  updateCodingActivityItem: async (item) => {
    set({
      codingActivities: get().codingActivities.map((current) => (current.id === item.id ? item : current))
    });
    await updateCodingActivity(item);
  },
  deleteCodingActivity: async (itemId) => {
    set({
      codingActivities: get().codingActivities.filter((item) => item.id !== itemId)
    });
    await removeCodingActivity(itemId);
  },
  toggleTaskDone: async (taskId) => {
    const existingTask = get().tasks.find((task) => task.id === taskId);

    if (!existingTask) {
      return;
    }

    const updatedTask: Task = {
      ...existingTask,
      done: !existingTask.done,
      progress: existingTask.done ? Math.min(existingTask.progress, 80) : 100,
      status: existingTask.done ? "In Progress" : "Completed",
      updatedAt: new Date().toISOString()
    };

    const nextTasks = get().tasks.map((task) => (task.id === taskId ? updatedTask : task));
    const nextStats = recomputeStats(nextTasks, get().userStats);

    set({
      tasks: nextTasks,
      userStats: nextStats
    });

    await Promise.all([updateTask(updatedTask), upsertUserStats(nextStats)]);
  },
  deleteTask: async (taskId) => {
    const nextTasks = get().tasks.filter((task) => task.id !== taskId);
    const nextStats = recomputeStats(nextTasks, get().userStats);

    set({
      tasks: nextTasks,
      userStats: nextStats
    });

    await Promise.all([removeTask(taskId), upsertUserStats(nextStats)]);
  },
  exportData: async () => exportSnapshot(),
  importData: async (snapshot) => {
    await importSnapshot(snapshot);
    set({
      ...snapshot
    });
  },
  resetData: async () => {
    const snapshot = await resetSnapshotToEmpty();
    set({
      ...snapshot
    });
  },
  loadSampleData: async () => {
    const snapshot = await loadSampleSnapshot();
    set({
      ...snapshot
    });
  }
}));

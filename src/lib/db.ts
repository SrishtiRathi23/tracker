import Dexie, { type Table } from "dexie";

import type {
  AIRoadmapTopic,
  AppSettings,
  Application,
  CodingActivity,
  DailyLog,
  DSAProblem,
  LearningTopic,
  MockInterview,
  NetworkingContact,
  OfferFrameworkEntry,
  PhaseOverviewItem,
  Project,
  ResourceItem,
  RevisionItem,
  SocialActivity,
  Task,
  WeeklyReviewItem,
  UserStats,
  WorkoutLog
} from "@/types/tracker";

export class QuestifyDatabase extends Dexie {
  tasks!: Table<Task, string>;
  dailyLogs!: Table<DailyLog, string>;
  learningTopics!: Table<LearningTopic, string>;
  aiRoadmap!: Table<AIRoadmapTopic, string>;
  phaseOverview!: Table<PhaseOverviewItem, string>;
  weeklyReviews!: Table<WeeklyReviewItem, string>;
  networkingContacts!: Table<NetworkingContact, string>;
  offerFramework!: Table<OfferFrameworkEntry, string>;
  dsaProblems!: Table<DSAProblem, string>;
  projects!: Table<Project, string>;
  applications!: Table<Application, string>;
  revisionItems!: Table<RevisionItem, string>;
  mockInterviews!: Table<MockInterview, string>;
  workoutLogs!: Table<WorkoutLog, string>;
  resources!: Table<ResourceItem, string>;
  socialActivities!: Table<SocialActivity, string>;
  codingActivities!: Table<CodingActivity, string>;
  userStats!: Table<UserStats, "primary">;
  settings!: Table<AppSettings, "primary">;

  constructor() {
    super("questify-tracker-db");

    this.version(2).stores({
      tasks: "id, date, type, status, done, updatedAt",
      dailyLogs: "id, date",
      learningTopics: "id, track, status",
      aiRoadmap: "id, phase, month, status",
      phaseOverview: "id, status, percentDone",
      weeklyReviews: "id, week, weekOf, phase",
      networkingContacts: "id, status, platform, nextAction",
      offerFramework: "id, area",
      dsaProblems: "id, category, difficulty, status, nextReview",
      projects: "id, status, completionPercent",
      applications: "id, stage, company, appliedDate, followUpDate",
      revisionItems: "id, category, status, nextReviewDue",
      mockInterviews: "id, date, type, done",
      workoutLogs: "id, date, workoutDone",
      resources: "id, section, status, pinned",
      socialActivities: "id, platform, date, metricType",
      codingActivities: "id, platform, date, difficulty",
      userStats: "id",
      settings: "id"
    });
  }
}

let dbInstance: QuestifyDatabase | null = null;

export function getDb() {
  if (!dbInstance) {
    dbInstance = new QuestifyDatabase();
  }

  return dbInstance;
}

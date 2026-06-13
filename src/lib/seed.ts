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
  TrackerSnapshot,
  WeeklyReviewItem,
  UserStats,
  WorkoutLog
} from "@/types/tracker";
import {
  generatedAiRoadmap,
  generatedApplications,
  generatedCodingActivities,
  generatedDailyLogs,
  generatedDsaProblems,
  generatedLearningTopics,
  generatedMockInterviews,
  generatedProjects,
  generatedResources,
  generatedRevisionItems,
  generatedSocialActivities,
  generatedUserStats,
  generatedWorkoutLogs
} from "@/lib/generated-tracker-data";

const today = new Date();

function isoDate(offsetDays = 0) {
  const date = new Date(today);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString();
}

function shortDate(offsetDays = 0) {
  return isoDate(offsetDays).slice(0, 10);
}

export const defaultSettings: AppSettings = {
  id: "primary",
  soundEnabled: true,
  animationsEnabled: true,
  minimumMode: false,
  remindersEnabled: true,
  syncMode: "offline-first",
  introSeen: false
};

export const emptyUserStats: UserStats = {
  id: "primary",
  xp: 0,
  level: 0,
  streak: 0,
  studyStreak: 0,
  dsaStreak: 0,
  workoutStreak: 0,
  revisionStreak: 0,
  badges: [],
  questsDone: 0,
  timeSpentMinutes: 0,
  lastActiveDate: ""
};

export const emptySnapshot: TrackerSnapshot = {
  tasks: [],
  dailyLogs: [],
  learningTopics: [],
  aiRoadmap: [],
  phaseOverview: [],
  weeklyReviews: [],
  networkingContacts: [],
  offerFramework: [],
  dsaProblems: [],
  projects: [],
  applications: [],
  revisionItems: [],
  mockInterviews: [],
  workoutLogs: [],
  resources: [],
  socialActivities: [],
  codingActivities: [],
  userStats: emptyUserStats,
  settings: defaultSettings
};

const sampleTasks: Task[] = [
  {
    id: "task-study-python",
    title: "Study Python fundamentals",
    type: "Study",
    icon: "bookOpen",
    date: shortDate(),
    progress: 60,
    target: "90 minutes",
    status: "In Progress",
    done: false,
    notes: "Focus on functions and data structures.",
    xpReward: 60,
    createdAt: isoDate(-1),
    updatedAt: isoDate()
  },
  {
    id: "task-dsa-one",
    title: "Solve 1 DSA problem",
    type: "DSA",
    icon: "brain",
    date: shortDate(),
    progress: 35,
    target: "1 problem",
    status: "Active",
    done: false,
    notes: "Pick one sliding window question.",
    xpReward: 45,
    createdAt: isoDate(-1),
    updatedAt: isoDate()
  },
  {
    id: "task-workout",
    title: "30 min workout",
    type: "Workout",
    icon: "dumbbell",
    date: shortDate(),
    progress: 100,
    target: "30 minutes",
    status: "Completed",
    done: true,
    notes: "Light cardio and stretching.",
    xpReward: 40,
    createdAt: isoDate(-1),
    updatedAt: isoDate()
  },
  {
    id: "task-revision",
    title: "Revise 2 key topics",
    type: "Revision",
    icon: "notebookPen",
    date: shortDate(),
    progress: 45,
    target: "2 topics",
    status: "In Progress",
    done: false,
    notes: "Review prompt engineering and Python OOP.",
    xpReward: 50,
    createdAt: isoDate(-1),
    updatedAt: isoDate()
  },
  {
    id: "task-apply-role",
    title: "Apply to 1 role",
    type: "Career",
    icon: "briefcaseBusiness",
    date: shortDate(),
    progress: 10,
    target: "1 application",
    status: "Planned",
    done: false,
    xpReward: 55,
    createdAt: isoDate(-1),
    updatedAt: isoDate()
  }
];

const sampleStats: UserStats = generatedUserStats as UserStats;

const sampleLearningTopics: LearningTopic[] = generatedLearningTopics as LearningTopic[];

const sampleAIRoadmap: AIRoadmapTopic[] = generatedAiRoadmap as AIRoadmapTopic[];

const samplePhaseOverview: PhaseOverviewItem[] = [
  {
    id: "phase-overview-1",
    phase: "Phase 0: Foundation",
    period: "May 2026",
    duration: "4 weeks",
    focus: "Python + NumPy + Pandas + Stats",
    keyDeliverable: "Can write clean Python scripts and EDA on real data",
    status: "Active",
    percentDone: 0,
    notes: "Imported from the AI Engineer tracker overview."
  }
];

const sampleWeeklyReviews: WeeklyReviewItem[] = [];

const sampleNetworkingContacts: NetworkingContact[] = [];

const sampleOfferFramework: OfferFrameworkEntry[] = [
  {
    id: "offer-framework-1",
    area: "Target Market",
    content: "AI Engineer and Data Analyst internship roles where proof of work matters."
  },
  {
    id: "offer-framework-2",
    area: "Positioning",
    content: "EEE background plus AI projects, consistent learning, and deployable work."
  }
];

const sampleDailyLogs: DailyLog[] = generatedDailyLogs as DailyLog[];

const sampleDSA: DSAProblem[] = generatedDsaProblems as DSAProblem[];

const sampleProjects: Project[] = generatedProjects as Project[];

const sampleApplications: Application[] = generatedApplications as Application[];

const sampleRevisionItems: RevisionItem[] = generatedRevisionItems as RevisionItem[];

const sampleMocks: MockInterview[] = generatedMockInterviews as MockInterview[];

const sampleWorkouts: WorkoutLog[] = generatedWorkoutLogs as WorkoutLog[];

const sampleResources: ResourceItem[] = generatedResources as ResourceItem[];

const sampleSocial: SocialActivity[] = generatedSocialActivities as SocialActivity[];

const sampleCoding: CodingActivity[] = generatedCodingActivities as CodingActivity[];

export const sampleSnapshot: TrackerSnapshot = {
  tasks: sampleTasks,
  dailyLogs: sampleDailyLogs,
  learningTopics: sampleLearningTopics,
  aiRoadmap: sampleAIRoadmap,
  phaseOverview: samplePhaseOverview,
  weeklyReviews: sampleWeeklyReviews,
  networkingContacts: sampleNetworkingContacts,
  offerFramework: sampleOfferFramework,
  dsaProblems: sampleDSA,
  projects: sampleProjects,
  applications: sampleApplications,
  revisionItems: sampleRevisionItems,
  mockInterviews: sampleMocks,
  workoutLogs: sampleWorkouts,
  resources: sampleResources,
  socialActivities: sampleSocial,
  codingActivities: sampleCoding,
  userStats: sampleStats,
  settings: defaultSettings
};

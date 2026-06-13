export type Status =
  | "Not Started"
  | "In Progress"
  | "Completed"
  | "Planned"
  | "Upcoming"
  | "Saved"
  | "Active"
  | "Overdue"
  | "Review Due"
  | "Skipped";

export type TaskType =
  | "Study"
  | "DSA"
  | "Workout"
  | "Revision"
  | "Career"
  | "Social"
  | "Project"
  | "Note";

export type NavItem = {
  href: string;
  label: string;
  icon: string;
  shortLabel?: string;
  description: string;
};

export type HeroAccent = {
  label: string;
  value: string;
  tone: "teal" | "yellow" | "coral" | "green";
};

export type UserStats = {
  id: "primary";
  xp: number;
  level: number;
  streak: number;
  studyStreak: number;
  dsaStreak: number;
  workoutStreak: number;
  revisionStreak: number;
  badges: string[];
  questsDone: number;
  timeSpentMinutes: number;
  lastActiveDate: string;
};

export type Task = {
  id: string;
  title: string;
  type: TaskType;
  icon?: string;
  date: string;
  progress: number;
  target?: string;
  status: Status;
  done: boolean;
  notes?: string;
  xpReward: number;
  createdAt: string;
  updatedAt: string;
};

export type TaskDraft = {
  title: string;
  type: TaskType;
  date: string;
  target?: string;
  notes?: string;
  xpReward?: number;
};

export type LearningTopic = {
  id: string;
  track:
    | "Python Core"
    | "Intermediate Python"
    | "Data & AI Libraries"
    | "AI Engineer Track"
    | "Data Analyst Track"
    | "ML Engineer Track";
  topic: string;
  subtopics?: string;
  resource?: string;
  status: Status;
  confidence?: number;
  link?: string;
  notes?: string;
};

export type LearningTopicDraft = {
  track: LearningTopic["track"];
  topic: string;
  subtopics?: string;
  resource?: string;
  status?: Status;
  confidence?: number;
  link?: string;
  notes?: string;
};

export type AIRoadmapTopic = {
  id: string;
  phase: string;
  month: string;
  section: string;
  topic: string;
  keySubtopics: string;
  status: Status;
  confidence: number;
  proofOfLearning?: string;
  dateDone?: string;
  notes?: string;
};

export type AIRoadmapTopicDraft = {
  phase: string;
  month: string;
  section: string;
  topic: string;
  keySubtopics: string;
  status?: Status;
  confidence?: number;
  proofOfLearning?: string;
  dateDone?: string;
  notes?: string;
};

export type DSAProblem = {
  id: string;
  number?: number;
  category: string;
  problemName: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: Status;
  dateSolved?: string;
  canRedoCold?: boolean;
  timeMin?: number;
  keyInsight?: string;
  nextReview?: string;
  link?: string;
  xp: number;
};

export type DSAProblemDraft = {
  number?: number;
  category: string;
  problemName: string;
  difficulty: DSAProblem["difficulty"];
  status?: Status;
  dateSolved?: string;
  canRedoCold?: boolean;
  timeMin?: number;
  keyInsight?: string;
  nextReview?: string;
  link?: string;
  xp?: number;
};

export type Project = {
  id: string;
  name: string;
  phase?: string;
  category?: string;
  problemSolved?: string;
  techStack: string[];
  status: Status;
  githubUrl?: string;
  liveUrl?: string;
  readmeDone?: boolean;
  completionPercent: number;
  notesBlockers?: string;
};

export type ProjectDraft = {
  name: string;
  phase?: string;
  category?: string;
  problemSolved?: string;
  techStack?: string[];
  status?: Status;
  githubUrl?: string;
  liveUrl?: string;
  readmeDone?: boolean;
  completionPercent?: number;
  notesBlockers?: string;
};

export type Application = {
  id: string;
  company: string;
  role: string;
  stage: "Wishlist" | "Applied" | "Interview" | "Offer" | "Closed";
  fundingStage?: string;
  appliedDate?: string;
  source?: string;
  platform?: string;
  jobType?: string;
  locationRemote?: string;
  appliedVia?: string;
  status?: string;
  response?: string;
  interviewDate?: string;
  round?: string;
  outcome?: string;
  followUpDate?: string;
  notes?: string;
  link?: string;
};

export type ApplicationDraft = {
  company: string;
  role: string;
  stage: Application["stage"];
  fundingStage?: string;
  appliedDate?: string;
  source?: string;
  platform?: string;
  jobType?: string;
  locationRemote?: string;
  appliedVia?: string;
  status?: string;
  response?: string;
  interviewDate?: string;
  round?: string;
  outcome?: string;
  followUpDate?: string;
  notes?: string;
  link?: string;
};

export type RevisionItem = {
  id: string;
  concept: string;
  category: string;
  firstLearned?: string;
  confidence: number;
  lastReviewed?: string;
  nextReviewDue?: string;
  notes?: string;
  status: Status;
};

export type RevisionItemDraft = {
  concept: string;
  category: string;
  firstLearned?: string;
  confidence?: number;
  lastReviewed?: string;
  nextReviewDue?: string;
  notes?: string;
  status?: Status;
};

export type MockInterview = {
  id: string;
  date: string;
  type: "DSA" | "System Design" | "Behavioral" | "AI" | "Mixed";
  partnerPlatform?: string;
  topicsCovered: string[];
  score: number;
  wentWell?: string;
  bombed?: string;
  fixByNextSession?: string;
  done: boolean;
  nextMockDate?: string;
};

export type MockInterviewDraft = {
  date: string;
  type: MockInterview["type"];
  partnerPlatform?: string;
  topicsCovered?: string[];
  score?: number;
  wentWell?: string;
  bombed?: string;
  fixByNextSession?: string;
  done?: boolean;
  nextMockDate?: string;
};

export type WorkoutLog = {
  id: string;
  date: string;
  day: string;
  workoutDone: boolean;
  caloriesConsumed?: number;
  currentWeightKg?: number;
  notes?: string;
};

export type WorkoutLogDraft = {
  date: string;
  day: string;
  workoutDone?: boolean;
  caloriesConsumed?: number;
  currentWeightKg?: number;
  notes?: string;
};

export type ResourceItem = {
  id: string;
  section:
    | "Skills to Learn"
    | "Certification Courses"
    | "Hackathons"
    | "Useful Links"
    | "Internship Opportunities"
    | "LinkedIn & Community";
  name: string;
  category?: string;
  provider?: string;
  description?: string;
  note?: string;
  dateOrTimeline?: string;
  status: Status;
  link: string;
  pinned?: boolean;
};

export type ResourceItemDraft = {
  section: ResourceItem["section"];
  name: string;
  category?: string;
  provider?: string;
  description?: string;
  note?: string;
  dateOrTimeline?: string;
  status?: Status;
  link: string;
  pinned?: boolean;
};

export type SocialActivity = {
  id: string;
  platform: "LinkedIn" | "GitHub" | "LeetCode" | "Codeforces" | "HackerEarth" | "Open Source";
  date: string;
  metricType: string;
  value: number | string;
  description?: string;
  link?: string;
};

export type SocialActivityDraft = {
  platform: SocialActivity["platform"];
  date: string;
  metricType: string;
  value: number | string;
  description?: string;
  link?: string;
};

export type DailyLog = {
  id: string;
  date: string;
  day: string;
  phase?: string;
  topicTask: string;
  resource?: string;
  hours?: number;
  codeWritten?: boolean;
  understood?: boolean;
  confusedAbout?: string;
  fixedBy?: string;
  tomorrowTopTask?: string;
  streak?: number;
};

export type DailyLogDraft = {
  date: string;
  day: string;
  phase?: string;
  topicTask: string;
  resource?: string;
  hours?: number;
  codeWritten?: boolean;
  understood?: boolean;
  confusedAbout?: string;
  fixedBy?: string;
  tomorrowTopTask?: string;
  streak?: number;
};

export type CodingActivity = {
  id: string;
  platform: "LeetCode" | "Codeforces" | "HackerEarth" | "GitHub";
  date: string;
  solvedCount?: number;
  rating?: number;
  difficulty?: "Easy" | "Medium" | "Hard";
  title?: string;
  link?: string;
};

export type CodingActivityDraft = {
  platform: CodingActivity["platform"];
  date: string;
  solvedCount?: number;
  rating?: number;
  difficulty?: CodingActivity["difficulty"];
  title?: string;
  link?: string;
};

export type PhaseOverviewItem = {
  id: string;
  phase: string;
  period: string;
  duration: string;
  focus: string;
  keyDeliverable: string;
  status: Status;
  percentDone: number;
  notes?: string;
};

export type PhaseOverviewItemDraft = {
  phase: string;
  period: string;
  duration: string;
  focus: string;
  keyDeliverable: string;
  status?: Status;
  percentDone?: number;
  notes?: string;
};

export type WeeklyReviewItem = {
  id: string;
  week: string;
  weekOf?: string;
  phase?: string;
  hoursStudied?: number;
  dsaSolved?: number;
  topicsDone?: number;
  whatIBuilt?: string;
  biggestWin?: string;
  biggestBlocker?: string;
  fixPlan?: string;
};

export type WeeklyReviewItemDraft = {
  week: string;
  weekOf?: string;
  phase?: string;
  hoursStudied?: number;
  dsaSolved?: number;
  topicsDone?: number;
  whatIBuilt?: string;
  biggestWin?: string;
  biggestBlocker?: string;
  fixPlan?: string;
};

export type NetworkingContact = {
  id: string;
  name: string;
  roleCompany?: string;
  platform?: string;
  profileUrl?: string;
  firstContact?: string;
  howConnected?: string;
  status: Status;
  lastInteraction?: string;
  nextAction?: string;
  notes?: string;
};

export type NetworkingContactDraft = {
  name: string;
  roleCompany?: string;
  platform?: string;
  profileUrl?: string;
  firstContact?: string;
  howConnected?: string;
  status?: Status;
  lastInteraction?: string;
  nextAction?: string;
  notes?: string;
};

export type OfferFrameworkEntry = {
  id: string;
  area: "Target Market" | "Positioning" | "Proof of Work" | "LinkedIn Material" | "Cold Email Material" | "Notes";
  content: string;
};

export type OfferFrameworkEntryDraft = {
  area: OfferFrameworkEntry["area"];
  content: string;
};

export type AppSettings = {
  id: "primary";
  soundEnabled: boolean;
  animationsEnabled: boolean;
  minimumMode: boolean;
  remindersEnabled: boolean;
  syncMode: "offline-first" | "manual-sync" | "supabase-ready";
  introSeen: boolean;
  lastExportedAt?: string;
};

export type TrackerSnapshot = {
  tasks: Task[];
  dailyLogs: DailyLog[];
  learningTopics: LearningTopic[];
  aiRoadmap: AIRoadmapTopic[];
  phaseOverview: PhaseOverviewItem[];
  weeklyReviews: WeeklyReviewItem[];
  networkingContacts: NetworkingContact[];
  offerFramework: OfferFrameworkEntry[];
  dsaProblems: DSAProblem[];
  projects: Project[];
  applications: Application[];
  revisionItems: RevisionItem[];
  mockInterviews: MockInterview[];
  workoutLogs: WorkoutLog[];
  resources: ResourceItem[];
  socialActivities: SocialActivity[];
  codingActivities: CodingActivity[];
  userStats: UserStats;
  settings: AppSettings;
};

export type DashboardTaskPreview = Task;

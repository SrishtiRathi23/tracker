"use client";

import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatCard } from "@/components/ui/stat-card";

const gettingStarted = [
  {
    title: "1. Start with Daily Compass",
    body: "Add today's tasks first. This is the fastest way to make the tracker useful because the home dashboard, progress cards, and reports all read from the same saved task data."
  },
  {
    title: "2. Use the right tracker for the right work",
    body: "Put learning topics in Learning Map, coding problems in DSA Arena, jobs in Career Hub, and workouts in Fitness Garden. Each section is built for that kind of progress."
  },
  {
    title: "3. Keep entries small and consistent",
    body: "This app works best when you log short, frequent updates instead of trying to write everything at once. A few clean entries are more useful than one giant dump."
  }
];

const featureGuides = [
  {
    title: "Home",
    detail: "Your overview page. It shows the current rhythm of your tracker, quick actions, and today's tasks."
  },
  {
    title: "Daily Compass",
    detail: "Add tasks, mark them done, edit them, and keep today's checklist moving."
  },
  {
    title: "Learning Map",
    detail: "Track topics, confidence, notes, links, and whether a subject is planned, active, or complete."
  },
  {
    title: "AI Engineer Quest",
    detail: "Use this for roadmap planning, daily logs, weekly reviews, phase tracking, and offer-building notes."
  },
  {
    title: "DSA Arena",
    detail: "Track problem status, difficulty, insight notes, review dates, and links back to the original problem."
  },
  {
    title: "Projects Lab",
    detail: "Log project status, stack, blockers, completion percent, live links, and GitHub references."
  },
  {
    title: "Career Hub",
    detail: "Manage job applications, stages, follow-ups, and networking contacts in one place."
  },
  {
    title: "Revision Cave",
    detail: "Keep revision items, confidence, review timing, and topic notes together for spaced repetition."
  },
  {
    title: "Mock Interview",
    detail: "Record sessions, scores, weak spots, what went well, and the date for the next mock."
  },
  {
    title: "Fitness Garden",
    detail: "Save workout logs, weight notes, calories, and whether a session was completed."
  },
  {
    title: "Social Coding",
    detail: "Track public coding activity, social growth, links, contribution notes, and platform progress."
  },
  {
    title: "Resource Vault",
    detail: "Save useful links, opportunities, courses, communities, and references you want to come back to."
  },
  {
    title: "Reports",
    detail: "Read your rollups. This section helps you quickly see what is completed, active, and worth reviewing."
  },
  {
    title: "Settings",
    detail: "Control sound, animations, minimum mode, reminders, backups, and restore behavior."
  }
];

const faqs = [
  {
    question: "How do I mark a task complete?",
    answer: "Go to Daily Compass or the Home dashboard task list. Each task row has a round check button and a Mark done button. When you complete a task, its status changes and the tracker updates the shared progress counts."
  },
  {
    question: "Will my data disappear when I refresh?",
    answer: "No. The tracker is local-first and saves data in your browser on this device, so refreshes should keep your progress."
  },
  {
    question: "Why are there separate sections instead of one big list?",
    answer: "Each section stores different details. Projects need completion percent and links, DSA needs review dates and difficulty, and career tracking needs stages and follow-ups."
  },
  {
    question: "What is the best daily workflow?",
    answer: "Open Daily Compass, add today's tasks, work through them, then use the deeper sections only when you need to update specific areas like learning, projects, or career."
  },
  {
    question: "What should I do if the UI feels too busy?",
    answer: "Open Settings and try minimum mode. It reduces visual noise and keeps the app focused on the next important action."
  }
];

const usageTips = [
  "Use short names for tasks and put the detail in notes.",
  "Update progress often instead of waiting until the end of the week.",
  "Treat Reports like a weekly review, not just a statistics page.",
  "Use Resource Vault as your saved reference shelf, not as a to-do list.",
  "Keep Career Hub and Projects Lab updated together so your job story stays current."
];

export default function GuidePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Guide & FAQ"
        title="Learn every feature and use the tracker with less guesswork."
        description="This section explains what each page is for, how to use the tracker day to day, and answers the most common questions about how everything fits together."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard iconName="bookMarked" label="Start Here" value="Daily Compass" detail="The easiest place to begin is the daily checklist and task flow." accent="teal" />
        <StatCard iconName="layers3" label="Main Use" value="Track by area" detail="Each section is designed for a different type of progress." accent="yellow" />
        <StatCard iconName="sparkles" label="Best Habit" value="Small updates" detail="Short frequent logging makes the whole tracker more useful." accent="green" />
      </div>

      <SectionCard title="Getting Started" description="If someone opens this website for the first time, this is the simplest path to follow.">
        <div className="grid gap-4 lg:grid-cols-3">
          {gettingStarted.map((item) => (
            <div key={item.title} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
              <h3 className="text-lg font-black text-quest-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-quest-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="What Each Section Does" description="Use this as the quick map for the whole website.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featureGuides.map((item) => (
            <div key={item.title} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
              <h3 className="text-lg font-black text-quest-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-quest-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard title="FAQ" description="Answers to the questions most people run into while using the app.">
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.question} className="rounded-[24px] border border-quest-stroke bg-white/80 p-4">
                <h3 className="text-lg font-black text-quest-navy">{item.question}</h3>
                <p className="mt-2 text-sm leading-6 text-quest-muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Usage Tips" description="A few habits that make the tracker easier to maintain.">
          <div className="space-y-3">
            {usageTips.map((tip) => (
              <div key={tip} className="rounded-[20px] border border-quest-stroke bg-white/80 px-4 py-3 text-sm font-medium leading-6 text-quest-navy">
                {tip}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

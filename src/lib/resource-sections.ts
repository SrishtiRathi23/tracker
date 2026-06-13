import type { ResourceItem } from "@/types/tracker";

export type ResourceSectionDefinition = {
  slug: string;
  title: string;
  description: string;
  section: ResourceItem["section"];
  accent: string;
};

export const resourceSections: ResourceSectionDefinition[] = [
  {
    slug: "skills-to-learn",
    title: "Skills to Learn",
    description: "Track topic ideas, notes, and external links.",
    section: "Skills to Learn",
    accent: "from-[#7C67F8]/14 to-[#B7A8FF]/10"
  },
  {
    slug: "certification-courses",
    title: "Certification Courses",
    description: "Keep important learning programs and timelines handy.",
    section: "Certification Courses",
    accent: "from-[#1FB6FF]/14 to-[#8ED8FF]/10"
  },
  {
    slug: "hackathons",
    title: "Hackathons",
    description: "Capture competitions, dates, and focus areas in one place.",
    section: "Hackathons",
    accent: "from-[#59C98C]/14 to-[#B4E8C8]/10"
  },
  {
    slug: "useful-links",
    title: "Useful Links",
    description: "Pin the docs and references you return to most often.",
    section: "Useful Links",
    accent: "from-[#FF9F43]/14 to-[#FFD8A8]/10"
  },
  {
    slug: "internship-opportunities",
    title: "Internship Opportunities",
    description: "Organize portals and career links worth revisiting.",
    section: "Internship Opportunities",
    accent: "from-[#14B8A6]/14 to-[#A7F3D0]/10"
  },
  {
    slug: "linkedin-community",
    title: "LinkedIn & Community",
    description: "Store outreach ideas, recruiters, and communities.",
    section: "LinkedIn & Community",
    accent: "from-[#7C67F8]/14 to-[#C4B5FD]/10"
  }
];

export function getResourceSectionBySlug(slug?: string) {
  return resourceSections.find((section) => section.slug === slug);
}

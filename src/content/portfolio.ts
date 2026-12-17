/**
 * ONE FILE TO EDIT. All copy, links and projects live here.
 *
 * Content and links for the Ayanokoji portfolio experience.
 * Keep links empty until a verified URL is available.
 */

export interface Profile {
  name: string;
  alias: string;
  role: string;
  location: string;
  tagline: string;
  availability: string;
  about: string[];
  skills: string[];
}

export interface ContactLink {
  label: string;
  handle: string;
  href: string; // Empty until a verified URL is available.
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  status: "live" | "in-progress" | "in-development";
  stack: string[];
  /** Path under /public, e.g. "/images/projects/my-site.webp" (16:10 works best). Empty uses in-development artwork. */
  screenshot: string;
  screenshotAlt: string;
  liveUrl: string; // Empty URLs are not displayed.
  sourceUrl: string; // Empty URLs are not displayed.
}

export const profile: Profile = {
  name: "JASON",
  alias: "Jason",
  role: "Self-taught developer",
  location: "Lagos, Nigeria",
  tagline: "Self-taught developer building real projects.",
  availability: "",
  about: [
    "I'm a self-taught developer based in Lagos, Nigeria. I learn by building real projects.",
  ],
  skills: ["JavaScript"],
};

const githubLink: ContactLink = { label: "GitHub", handle: "", href: "" };

export const contactLinks: ContactLink[] = [
  ...(githubLink.href ? [githubLink] : []),
  { label: "Email", handle: "ugoamadijason40@gmail.com", href: "mailto:ugoamadijason40@gmail.com" },
];

const developingProject = (n: number): Project => ({
  id: `project-${n}`,
  title: "In development",
  summary: "Project details will be shared here when available.",
  status: "in-development",
  stack: [],
  screenshot: "",
  screenshotAlt: "Abstract crimson and black project artwork",
  liveUrl: "",
  sourceUrl: "",
});

export const projects: Project[] = [developingProject(1), developingProject(2), developingProject(3)];

/** Shown as the last card in every project track. Set to null to hide it. */
export const futureProject: { title: string; text: string } | null = {
  title: "Next project",
  text: "Space reserved for what I build next.",
};

export const siteMeta = {
  title: "Jason — Developer portfolio",
  description: "Self-taught developer in Lagos, Nigeria. Projects, links and a few different ways to read them.",
};

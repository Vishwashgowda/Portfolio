export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  type: "internship" | "leadership" | "volunteer" | "research";
  startDate: string;
  endDate: string;
  current?: boolean;
  description: string[];
  technologies?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "teaching-assistant-c",
    role: "Teaching Assistant — C Programming",
    organization: "PES University",
    type: "leadership",
    startDate: "Jan 2026",
    endDate: "May 2026",
    description: [
      "Mentored 60 students in C programming labs, reinforcing core concepts and problem-solving skills.",
      "Graded assignments and provided detailed feedback to help students identify and fix logical errors.",
      "Led weekly doubt-clearing sessions, improving student comprehension and lab performance.",
    ],
    technologies: ["C", "Debugging"],
  },
  {
    id: "google-campus-ambassador",
    role: "Google Campus Ambassador",
    organization: "Google",
    type: "leadership",
    startDate: "2025",
    endDate: "2026",
    description: [
      "Represented Google on campus and engaged the student community through tech-focused events.",
      "Ran a workshop for the campus community as part of the Google Campus Ambassador program activities.",
    ],
  },
];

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

// Add your real experience entries here.
// Currently using placeholder — update with your actual internship/experience details.
export const experience: ExperienceEntry[] = [
  // PLACEHOLDER — Add your internship or work experience here.
  // Example structure:
  // {
  //   id: "internship-1",
  //   role: "Machine Learning Intern",
  //   organization: "Company Name",
  //   type: "internship",
  //   startDate: "Jun 2024",
  //   endDate: "Aug 2024",
  //   description: [
  //     "Worked on ...",
  //     "Implemented ...",
  //   ],
  //   technologies: ["Python", "PyTorch"],
  // },
];

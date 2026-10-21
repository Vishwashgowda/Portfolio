export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  specialization: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  coursework?: string[];
  achievements?: string[];
}

export const education: EducationEntry[] = [
  {
    id: "pesu",
    institution: "PES University",
    degree: "B.Tech",
    specialization: "Computer Science and Engineering",
    startDate: "Aug 2023",
    endDate: "2027",
    current: true,
    coursework: [
      "Operating Systems",
      "Computer Networks",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Software Engineering & SDLC",
      "Compiler Design",
      "Machine Learning",
      "Cloud Computing",
    ],
  },
];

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
    startDate: "2023",
    endDate: "2027",
    current: true,
    coursework: [
      "Data Structures & Algorithms",
      "Machine Learning",
      "Computer Vision",
      "Database Management Systems",
      "Operating Systems",
      "Object-Oriented Programming",
    ],
  },
];

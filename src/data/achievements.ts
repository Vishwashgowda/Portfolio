export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "certification" | "hackathon" | "award" | "research";
  link?: string;
}

// Add certifications, hackathon wins, research papers, or awards here.
export const achievements: Achievement[] = [
  // PLACEHOLDER — Add your certifications/achievements here.
  // Example:
  // {
  //   id: "cert-1",
  //   title: "Deep Learning Specialization",
  //   issuer: "Coursera / DeepLearning.AI",
  //   date: "2024",
  //   type: "certification",
  //   link: "https://...",
  // },
];

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "AI & Generative AI",
    skills: [
      "Generative AI",
      "LLM Integration",
      "AI API Integration",
      "LangChain",
      "Prompt Engineering",
      "RAG Pipelines",
    ],
  },
  {
    category: "Computer Vision & ML",
    skills: [
      "Computer Vision",
      "OpenCV",
      "PyTorch",
      "Machine Learning",
      "Pose Estimation",
      "Object Detection",
      "YOLOv8",
    ],
  },
  {
    category: "Languages",
    skills: ["Python", "Java", "C++", "SQL"],
  },
  {
    category: "Backend & APIs",
    skills: ["MuleSoft", "REST APIs", "DataWeave", "APIkit", "FastAPI"],
  },
  {
    category: "Databases & Messaging",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "RabbitMQ"],
  },
  {
    category: "Tools & Infra",
    skills: ["Git", "GitHub", "Docker", "Linux", "Maven", "AWS"],
  },
];

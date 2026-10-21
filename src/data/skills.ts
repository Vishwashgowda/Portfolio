export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "C", "C++", "SQL"],
  },
  {
    category: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "YOLOv8",
      "BlazePose",
      "Graph Attention Networks",
      "LangChain",
      "FAISS",
      "Ollama",
      "RAG Pipelines",
    ],
  },
  {
    category: "Computer Vision",
    skills: ["OpenCV", "MTCNN", "MediaPipe", "Deep Learning", "PIL / Pillow"],
  },
  {
    category: "Databases & Cloud",
    skills: ["MySQL", "MongoDB", "Apache Spark", "Apache Kafka", "AWS EC2", "AWS VPC"],
  },
  {
    category: "Systems & Tooling",
    skills: ["Linux CLI", "Git", "GitHub", "Docker", "Kubernetes", "Debugging", "Root Cause Analysis"],
  },
  {
    category: "Web Technologies",
    skills: ["HTML", "CSS", "React", "Flask", "Streamlit"],
  },
  {
    category: "Software Engineering",
    skills: ["SDLC", "OOP Concepts", "Design Patterns", "Test Case Design", "Code Review", "Bug Reporting"],
  },
];

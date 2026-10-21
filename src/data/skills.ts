export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "TypeScript", "JavaScript", "C", "Java", "SQL"],
  },
  {
    category: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "LangChain",
      "Hugging Face",
      "OpenAI API",
      "Prompt Engineering",
    ],
  },
  {
    category: "Computer Vision",
    skills: ["OpenCV", "YOLOv8", "MediaPipe", "dlib", "PIL / Pillow"],
  },
  {
    category: "RAG & LLM Systems",
    skills: ["FAISS", "ChromaDB", "LangChain", "RAG Pipelines", "Embeddings", "Vector Search"],
  },
  {
    category: "Data & Analytics",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
  },
  {
    category: "Web & APIs",
    skills: ["Next.js", "React", "Streamlit", "FastAPI", "REST APIs", "HTML", "CSS"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Linux", "Docker (basics)"],
  },
];

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  myRole: string;
  techStack: string[];
  features: string[];
  challenges: string;
  results?: string;
  github?: string;
  demo?: string;
  paper?: string;
  image?: string;
  category: "ai-ml" | "computer-vision" | "rag" | "analytics" | "web";
  featured: boolean;
  status: "live" | "private" | "wip";
}

export const projects: Project[] = [
  {
    id: "gritsense",
    title: "GritSense",
    tagline: "Real-time volleyball analytics powered by computer vision.",
    description:
      "GritSense is a real-time volleyball analytics system that uses computer vision to track players, detect ball trajectories, and generate performance statistics during live matches.",
    problem:
      "Coaches and analysts lack accessible, affordable tools to extract actionable insights from volleyball matches without expensive broadcast setups.",
    myRole:
      "Designed the computer vision pipeline, player tracking module, and the analytics dashboard. Responsible for model selection, integration, and performance optimization.",
    techStack: [
      "Python",
      "OpenCV",
      "YOLOv8",
      "PyTorch",
      "NumPy",
      "Matplotlib",
    ],
    features: [
      "Real-time player and ball detection",
      "Trajectory analysis and heatmaps",
      "Match statistics dashboard",
      "Frame-by-frame event logging",
    ],
    challenges:
      "Achieving reliable ball detection at high speeds with minimal latency required careful model tuning and frame interpolation strategies.",
    github: "https://github.com/Vishwashgowda",
    status: "private",
    category: "computer-vision",
    featured: true,
  },
  {
    id: "agro-veritas",
    title: "Agro-Veritas",
    tagline: "AI-powered coffee disease diagnosis using RAG.",
    description:
      "Agro-Veritas is a domain-specific AI assistant that helps farmers and agronomists diagnose coffee plant diseases through a Retrieval-Augmented Generation (RAG) pipeline grounded in expert agricultural knowledge.",
    problem:
      "Farmers in coffee-growing regions often lack timely access to expert agronomists, leading to misdiagnosis, crop loss, and overuse of pesticides.",
    myRole:
      "Built the end-to-end RAG pipeline including document ingestion, embedding, vector retrieval, and response generation. Designed the conversational interface.",
    techStack: [
      "Python",
      "LangChain",
      "FAISS",
      "OpenAI API",
      "Streamlit",
      "PyPDF",
    ],
    features: [
      "Document-grounded disease diagnosis",
      "Vector similarity search for relevant context",
      "Conversational Q&A interface",
      "Source citation for each response",
    ],
    challenges:
      "Ensuring the model stayed grounded in the provided documents and didn't hallucinate agronomic advice required careful prompt engineering and retrieval filtering.",
    github: "https://github.com/Vishwashgowda",
    status: "private",
    category: "rag",
    featured: true,
  },
  {
    id: "facepaint",
    title: "FacePaint",
    tagline: "Localized facial expression transfer using deep learning.",
    description:
      "FacePaint is a localized facial expression transfer project that applies the expression of a source face to a target face while preserving the target's identity and other facial attributes.",
    problem:
      "Existing face-swapping tools either transfer entire appearance or require complex 3D models. FacePaint focuses specifically on expression transfer with identity preservation.",
    myRole:
      "Researched the approach, implemented the facial landmark detection pipeline, and developed the blending and transfer logic using deep learning frameworks.",
    techStack: [
      "Python",
      "PyTorch",
      "MediaPipe",
      "OpenCV",
      "dlib",
    ],
    features: [
      "Facial landmark-based expression isolation",
      "Identity-preserving expression transfer",
      "Real-time preview mode",
      "Batch processing support",
    ],
    challenges:
      "Cleanly separating expression from identity in the latent space without introducing visual artifacts required iterative experimentation with blending masks.",
    github: "https://github.com/Vishwashgowda",
    status: "private",
    category: "computer-vision",
    featured: true,
  },
];

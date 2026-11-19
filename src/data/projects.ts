export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  myRole: string;
  techStack: string[];
  features: string[];
  challenges: string;
  results?: string;
  github?: string;
  demo?: string;
  category: "ai-ml" | "computer-vision" | "rag" | "analytics" | "web" | "backend";
  featured: boolean;
  status: "live" | "private" | "wip";
}

export const projects: Project[] = [
  {
    id: "gritsense",
    title: "GritSense",
    tagline: "Real-time volleyball group activity recognition and forecasting.",
    description:
      "A real-time perception pipeline for volleyball analytics using multi-player tracking, pose estimation, and graph attention networks to recognize and forecast group activities during live matches.",
    myRole:
      "Led a 4-member team — owned architecture, integration, and delivery end-to-end. Designed the player-association algorithm for robust tracking through occlusion, led code reviews to root-cause failures and enforce best practices. Built and tested the full detection-to-speed-computation pipeline.",
    techStack: ["Python", "PyTorch", "YOLOv8", "BlazePose", "Graph Attention Networks", "OpenCV"],
    features: [
      "Real-time player and ball detection with occlusion handling",
      "Pose estimation using BlazePose for biomechanical analysis",
      "Group activity recognition via Graph Attention Networks",
      "End-to-end detection-to-speed-computation pipeline",
      "Test-driven validation against real match footage",
    ],
    challenges:
      "Robust player association through occlusion required a custom tracking algorithm. Test scenarios were written against real match footage to catch pipeline-level bugs before deployment.",
    results:
      "Hit@1 57.4% · Hit@3 85.3% · Hit@5 93.3% · mAP 36.8 on the CVPR volleyball group-activity benchmark.",
    github: "https://github.com/yashkumar0410/GRITSENSE",
    status: "wip",
    category: "computer-vision",
    featured: true,
  },
  {
    id: "loanflow",
    title: "LoanFlow",
    tagline: "Enterprise Loan Orchestration Platform.",
    description:
      "An API-led, event-driven banking loan processing ecosystem built using MuleSoft, RabbitMQ and PostgreSQL, orchestrating application intake, document verification, credit assessment, explainable loan decisions and applicant notifications.",
    myRole:
      "Owned loan-notification-proc: notification processing, asynchronous message consumption, RabbitMQ integration, loan decision event handling, SMTP email integration, notification templates, DataWeave transformations, notification delivery status, and error handling with retry mechanisms.",
    techStack: ["MuleSoft", "RabbitMQ", "PostgreSQL", "Java 17", "DataWeave", "REST APIs"],
    features: [
      "Five MuleSoft applications (Experience, Process, System APIs)",
      "Asynchronous messaging via RabbitMQ queues (loan.verify.q, loan.score.q, loan.decision.q)",
      "PostgreSQL persistence with transactional outbox pattern",
      "Explainable loan decisions and applicant notifications",
      "MUnit testing and APIkit-based RAML contracts",
    ],
    challenges:
      "Coordinating reliable asynchronous hand-offs across five Mule applications required careful queue routing, dead-letter handling, and transactional outbox consistency.",
    results:
      "Cognizant NPN Hackathon · Use Case 22 · Enterprise Backend Engineering.",
    github: "https://github.com/Aritraghoshdastidar/Use_Case_22_Banking_Loan_Application_Processing",
    status: "private",
    category: "backend",
    featured: false,
  },
  {
    id: "agro-veritas",
    title: "Agro-Veritas",
    tagline: "Hallucination-aware coffee disease diagnosis using RAG.",
    description:
      "An end-to-end Retrieval-Augmented Generation system for diagnosing coffee plant diseases, built with LangChain, FAISS, and Ollama. Reduces hallucinations by grounding responses in a verified agricultural knowledge base.",
    myRole:
      "Owned the full RAG pipeline from architecture through evaluation — document ingestion, vector indexing, retrieval, and response generation. Authored 120 test cases to validate outputs and root-cause failures through code analysis and debugging.",
    techStack: ["Python", "LangChain", "FAISS", "Ollama", "Streamlit"],
    features: [
      "End-to-end RAG pipeline with LangChain and FAISS",
      "120 hand-authored test cases for output validation",
      "Source citation and hallucination monitoring",
      "Streamlit conversational interface",
    ],
    challenges:
      "Reducing hallucinations required systematic evaluation — 120 test cases were authored to identify failure modes and guide iterative prompt and retrieval improvements.",
    results:
      "Improved Top-1 accuracy from 16.67% → 41.67%. Reduced hallucination rate from 65.55% → 44.72% vs. standard RAG.",
    github: "https://github.com/Vishwashgowda/agro-veritas-coffee-disease-diagnosis-rag",
    status: "live",
    category: "rag",
    featured: true,
  },
  {
    id: "facepaint",
    title: "FacePaint",
    tagline: "Localized facial expression transfer with identity preservation.",
    description:
      "A deep learning project that transfers facial expressions from a source image to a target face while preserving the target's identity. Three approaches were designed and benchmarked to find the optimal accuracy–robustness trade-off.",
    myRole:
      "Designed and benchmarked three approaches to facial expression transfer. Implemented adaptive facial masking and MTCNN landmark detection. Validated with a test-to-break approach across edge cases including lighting variation, occlusion, and pose differences.",
    techStack: ["Python", "PyTorch", "OpenCV", "MTCNN", "Deep Learning"],
    features: [
      "MTCNN-based facial landmark detection",
      "Adaptive facial masking for identity preservation",
      "Three benchmarked transfer approaches",
      "Edge-case validation: lighting, occlusion, pose",
    ],
    challenges:
      "Cleanly isolating the expression region without introducing artifacts across diverse lighting and pose conditions required adaptive masking and extensive edge-case testing.",
    results:
      "95.35% accuracy on JAFFE dataset. Generalization tested on WIDER-Face across challenging edge cases.",
    github: "https://github.com/Vishwashgowda/FacePaint-Localized-Transfer-on-Facial-Expressions",
    status: "live",
    category: "computer-vision",
    featured: true,
  },
];

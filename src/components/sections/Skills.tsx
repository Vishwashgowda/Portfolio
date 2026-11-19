"use client";
import { skillGroups } from "@/data/skills";
import SectionIntro from "@/components/ui/SectionIntro";
import Reveal from "@/components/ui/Reveal";

const codes: Record<string, string> = {
  Python: "Py",
  Java: "Ja",
  C: "C",
  "C++": "C+",
  SQL: "SQ",
  "Generative AI": "Ga",
  "LLM Integration": "Li",
  "AI API Integration": "Ai",
  LangChain: "Lc",
  "Prompt Engineering": "Pe",
  "RAG Pipelines": "Rg",
  FAISS: "Fa",
  Ollama: "Ol",
  "Computer Vision": "Cv",
  OpenCV: "Oc",
  PyTorch: "Pt",
  "Machine Learning": "Ml",
  "Pose Estimation": "Pe",
  "Object Detection": "Od",
  YOLOv8: "Y8",
  BlazePose: "Bp",
  "Graph Attention Networks": "Ga",
  MTCNN: "Mt",
  MediaPipe: "Mp",
  "Deep Learning": "Dl",
  "PIL / Pillow": "Pl",
  MuleSoft: "Ms",
  "REST APIs": "Ra",
  DataWeave: "Dw",
  APIkit: "Ak",
  Flask: "Fl",
  Streamlit: "St",
  PostgreSQL: "Pg",
  MySQL: "My",
  MongoDB: "Mo",
  RabbitMQ: "Rq",
  "Apache Spark": "Sp",
  "Apache Kafka": "Kf",
  Git: "Gi",
  GitHub: "Gh",
  Docker: "Dk",
  Kubernetes: "Ku",
  "Linux CLI": "Li",
  Maven: "Mv",
  "AWS EC2": "E2",
  "AWS VPC": "Vp",
  Debugging: "Db",
  "Root Cause Analysis": "Rc",
  SDLC: "Sd",
  "OOP Concepts": "Oo",
  "Design Patterns": "Dp",
  "Test Case Design": "Tc",
  "Code Review": "Cr",
  "Bug Reporting": "Br",
  HTML: "Ht",
  CSS: "Cs",
  React: "Re",
};

const monogram = (skill: string) => codes[skill] ?? skill.slice(0, 2);

export default function Skills() {
  const total = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);
  const allSkills = skillGroups.flatMap((group) => group.skills);

  return (
    <section id="skills" className="section scroll-mt-24">
      <div className="shell">
        <SectionIntro
          index="05"
          eyebrow="Technical index"
          title={
            <>
              Tools I&apos;ve <span className="serif">worked with.</span>
            </>
          }
          aside={
            <span className="eyebrow text-muted">
              {total} tools / {skillGroups.length} groups
            </span>
          }
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[264px_1fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="max-w-[22rem] text-[0.9rem] leading-[1.9] text-body">
                A working set of languages, frameworks and platforms — grouped by how they are
                actually used, not collected as badges.
              </p>

              <div className="mt-8 border-t border-edge-strong/70">
                {skillGroups.map((group, index) => (
                  <div
                    key={group.category}
                    className="flex items-baseline justify-between gap-4 border-b border-edge py-3"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[8px] tracking-[0.14em] text-brand">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[0.8rem] leading-snug text-ink">
                        {group.category}
                      </span>
                    </div>
                    <span className="font-mono text-[8px] text-subtle">
                      {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <div className="flex items-baseline justify-between border-b border-edge-strong/70 pb-3">
                <p className="eyebrow">All technologies</p>
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                  {total} items
                </span>
              </div>

              <div className="mt-px grid grid-cols-2 gap-px bg-edge sm:grid-cols-3 xl:grid-cols-4">
                {allSkills.map((skill) => (
                  <div
                    key={skill}
                    title={
                      skillGroups.find((group) => group.skills.includes(skill))?.category ?? skill
                    }
                    className="group flex min-h-[74px] items-center gap-3 bg-night px-3.5 py-3 transition-colors duration-300 hover:bg-brand/[0.06]"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[3px] border border-edge-strong/70 font-mono text-[9px] text-muted transition-colors duration-300 group-hover:border-brand/70 group-hover:text-brand">
                      {monogram(skill)}
                    </span>
                    <span className="font-display text-[0.82rem] leading-tight tracking-tight text-ink">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Pixel-art project figures.
 *
 * Hand-drawn SVG schematics in a single restricted palette so the three
 * projects read as one documented set instead of three unrelated screenshots.
 * Everything is square-edged and aligned to a 10px grid.
 */

const bg = "#12150e";
const grid = "rgba(214, 226, 199, 0.07)";
const hair = "rgba(214, 226, 199, 0.33)";
const cream = "#e9eddc";
const sage = "#8fbf94";
const amber = "#d9b26a";
const dim = "#5a6856";

const mono = "var(--font-mono)";
const display = "var(--font-display)";

function Backdrop({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={grid} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={bg} />
      <rect width="800" height="500" fill={`url(#${id})`} />
    </>
  );
}

function Caption({ text, meta }: { text: string; meta: string }) {
  return (
    <>
      <text x="40" y="44" fill={sage} fontFamily={mono} fontSize="9" letterSpacing="2.4">
        {text}
      </text>
      <text
        x="760"
        y="44"
        fill={dim}
        fontFamily={mono}
        fontSize="8"
        letterSpacing="2"
        textAnchor="end"
      >
        {meta}
      </text>
      <line x1="40" y1="62" x2="760" y2="62" stroke={hair} strokeWidth="1" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* GritSense — top-down court, detection boxes and a pose skeleton     */
/* ------------------------------------------------------------------ */

function Player({
  x,
  y,
  colour,
  tracked = false,
}: {
  x: number;
  y: number;
  colour: string;
  tracked?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`} opacity={tracked ? 1 : 0.62}>
      <rect
        x="-24"
        y="-12"
        width="48"
        height="70"
        fill="none"
        stroke={colour}
        strokeWidth="1"
        opacity={tracked ? 0.95 : 0.5}
      />
      {/* head */}
      <rect x="-4" y="-2" width="8" height="8" fill={colour} />
      {/* torso */}
      <rect x="-7" y="7" width="14" height="17" fill={colour} opacity="0.92" />
      {/* arms */}
      <rect x="-13" y="9" width="5" height="14" fill={colour} opacity="0.75" />
      <rect x="8" y="9" width="5" height="14" fill={colour} opacity="0.75" />
      {/* legs */}
      <rect x="-8" y="25" width="6" height="21" fill={colour} opacity="0.8" />
      <rect x="2" y="25" width="6" height="21" fill={colour} opacity="0.8" />
      {tracked && (
        <g stroke={amber} strokeWidth="1.5" fill="none">
          <path d="M0 2 L0 10 M0 10 L-9 22 M0 10 L9 22 M-9 22 L-11 44 M9 22 L11 44" />
        </g>
      )}
    </g>
  );
}

export function GritSenseArt() {
  const players: [number, number, string, boolean][] = [
    [150, 200, cream, false],
    [232, 330, cream, false],
    [306, 214, amber, true],
    [352, 356, cream, false],
    [512, 186, cream, false],
    [566, 342, cream, false],
    [660, 250, cream, false],
  ];

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Pixel-art schematic: volleyball court with player bounding boxes, a pose skeleton and a ball trajectory"
    >
      <Backdrop id="paGridG" />
      <Caption text="GRITSENSE / MULTI-PLAYER TRACKING" meta="MATCH 04 · SET 2" />

      {/* court */}
      <rect x="70" y="104" width="660" height="330" fill="#191e14" />
      <g stroke={hair} fill="none" strokeWidth="1.5">
        <rect x="70" y="104" width="660" height="330" />
        <line x1="70" y1="150" x2="730" y2="150" strokeDasharray="2 6" />
        <line x1="70" y1="388" x2="730" y2="388" strokeDasharray="2 6" />
        <line x1="290" y1="104" x2="290" y2="434" opacity="0.6" />
        <line x1="510" y1="104" x2="510" y2="434" opacity="0.6" />
      </g>
      <line x1="400" y1="104" x2="400" y2="434" stroke={cream} strokeOpacity="0.45" strokeWidth="2" />
      <rect x="394" y="104" width="12" height="330" fill={cream} opacity="0.05" />

      {/* ball flight */}
      <path
        d="M180 236 C 260 300, 330 300, 400 268"
        fill="none"
        stroke={amber}
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeDasharray="5 7"
      />
      <path
        d="M400 268 C 470 236, 540 224, 618 208"
        fill="none"
        stroke={amber}
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeDasharray="5 7"
      />

      {players.map(([x, y, colour, tracked], i) => (
        <Player key={i} x={x} y={y} colour={colour} tracked={tracked} />
      ))}

      {/* ball */}
      <rect x="394" y="260" width="13" height="13" fill={cream} />
      <rect x="394" y="260" width="13" height="4" fill={amber} opacity="0.75" />

      {/* confidence tags on two detections */}
      {[
        [282, 190, "ID 04 · 0.93"],
        [488, 162, "ID 07 · 0.88"],
      ].map(([x, y, label]) => (
        <g key={label as string}>
          <rect x={x as number} y={y as number} width="76" height="14" fill={bg} opacity="0.85" />
          <text
            x={(x as number) + 5}
            y={(y as number) + 10}
            fill={dim}
            fontFamily={mono}
            fontSize="7"
            letterSpacing="1.2"
          >
            {label as string}
          </text>
        </g>
      ))}

    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Agro-Veritas — retrieval pipeline in two rows                       */
/* ------------------------------------------------------------------ */

export function AgroVeritasArt() {
  const nodes = [
    { x: 40, y: 100, n: "01", title: "Documents", note: "agricultural corpus" },
    { x: 305, y: 100, n: "02", title: "Chunk + embed", note: "LangChain" },
    { x: 570, y: 100, n: "03", title: "FAISS index", note: "vector store" },
    { x: 570, y: 268, n: "04", title: "Retriever", note: "top-k context" },
    { x: 305, y: 268, n: "05", title: "Ollama", note: "grounded generation" },
    { x: 40, y: 268, n: "06", title: "Cited answer", note: "source-backed" },
  ];

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Pixel-art schematic: documents, chunking and embeddings, FAISS index, retriever, Ollama generation, cited answer"
    >
      <Backdrop id="paGridA" />
      <Caption text="AGRO-VERITAS / RETRIEVAL PIPELINE" meta="RAG · OLLAMA" />

      <g stroke={sage} strokeOpacity="0.45" strokeWidth="1.5" fill="none">
        <path d="M240 138H297M225 122h-8v32h8" opacity="0" />
        <path d="M240 138H296" />
        <path d="M505 138H561" />
        <path d="M670 178V258" />
        <path d="M560 306H512" />
        <path d="M300 306H256" />
      </g>
      {[
        [296, 133],
        [561, 133],
        [665, 253],
        [512, 301],
        [256, 301],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}l9 5l-9 5z`} fill={sage} opacity="0.55" />
      ))}

      {nodes.map((node) => (
        <g key={node.n}>
          <rect x={node.x} y={node.y} width="190" height="76" fill="#171b12" stroke={hair} />
          <rect x={node.x} y={node.y} width="3" height="76" fill={sage} />
          <text
            x={node.x + 16}
            y={node.y + 22}
            fill={sage}
            fontFamily={mono}
            fontSize="8"
            letterSpacing="2"
          >
            {node.n}
          </text>
          <text x={node.x + 16} y={node.y + 44} fill={cream} fontFamily={display} fontSize="17">
            {node.title}
          </text>
          <text
            x={node.x + 16}
            y={node.y + 62}
            fill={dim}
            fontFamily={mono}
            fontSize="7.5"
            letterSpacing="1"
          >
            {node.note}
          </text>
        </g>
      ))}

    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* FacePaint — two landmark meshes with a transfer arrow               */
/* ------------------------------------------------------------------ */

function headOutline(cx: number) {
  const pts: [number, number][] = [
    [0, 118],
    [38, 126],
    [66, 158],
    [74, 198],
    [70, 240],
    [56, 286],
    [32, 318],
    [0, 332],
    [-32, 318],
    [-56, 286],
    [-70, 240],
    [-74, 198],
    [-66, 158],
    [-38, 126],
  ];
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${cx + x} ${y}`).join(" ") + " Z";
}

function landmarks(cx: number, mouthShift: number) {
  return {
    browL: [cx - 34, 184],
    browR: [cx + 34, 184],
    eyeL: [cx - 30, 204],
    eyeR: [cx + 30, 204],
    templeL: [cx - 62, 196],
    templeR: [cx + 62, 196],
    nose: [cx, 234],
    cheekL: [cx - 46, 240],
    cheekR: [cx + 46, 240],
    mouthL: [cx - 26, 262 + mouthShift],
    mouthR: [cx + 26, 262 + mouthShift],
    mouthC: [cx, 268 + mouthShift],
    jawL: [cx - 40, 292],
    jawR: [cx + 40, 292],
    chin: [cx, 306],
  } as const;
}

function FaceMesh({ cx, mouthShift }: { cx: number; mouthShift: number }) {
  const p = landmarks(cx, mouthShift);
  const edges: [readonly number[], readonly number[]][] = [
    [p.browL, p.eyeL],
    [p.browR, p.eyeR],
    [p.templeL, p.eyeL],
    [p.templeR, p.eyeR],
    [p.eyeL, p.nose],
    [p.eyeR, p.nose],
    [p.templeL, p.cheekL],
    [p.templeR, p.cheekR],
    [p.cheekL, p.jawL],
    [p.cheekR, p.jawR],
    [p.jawL, p.chin],
    [p.jawR, p.chin],
    [p.nose, p.mouthC],
    [p.mouthL, p.mouthC],
    [p.mouthC, p.mouthR],
    [p.cheekL, p.mouthL],
    [p.cheekR, p.mouthR],
  ];

  return (
    <g>
      <path d={headOutline(cx)} fill="none" stroke={hair} strokeWidth="1.5" />
      <g stroke={sage} strokeOpacity="0.45" strokeWidth="1">
        {edges.map(([a, b], i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
        ))}
      </g>
      {Object.values(p).map(([x, y], i) => (
        <rect key={i} x={x - 2.5} y={y - 2.5} width="5" height="5" fill={cream} />
      ))}
      {/* eyes and mouth as pixel blocks */}
      <rect x={p.eyeL[0] - 5} y={p.eyeL[1] - 4} width="11" height="8" fill={bg} />
      <rect x={p.eyeL[0] - 4} y={p.eyeL[1] - 2} width="6" height="4" fill={amber} />
      <rect x={p.eyeR[0] - 5} y={p.eyeR[1] - 4} width="11" height="8" fill={bg} />
      <rect x={p.eyeR[0] - 2} y={p.eyeR[1] - 2} width="6" height="4" fill={amber} />
      <line
        x1={p.mouthL[0]}
        y1={p.mouthL[1]}
        x2={p.mouthR[0]}
        y2={p.mouthR[1]}
        stroke={cream}
        strokeOpacity="0.7"
        strokeWidth="2"
      />
    </g>
  );
}

export function FacePaintArt() {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Pixel-art schematic: facial landmark mesh on a source face mapped onto a target face with identity preserved"
    >
      <Backdrop id="paGridF" />
      <Caption text="FACEPAINT / LANDMARK TRANSFER" meta="MTCNN · 68 POINTS" />

      <FaceMesh cx={190} mouthShift={0} />
      <FaceMesh cx={610} mouthShift={-12} />

      {/* transfer arrows */}
      {[176, 208, 240, 272, 304].map((y, i) => (
        <g key={y} opacity={0.55 + i * 0.08}>
          <line x1="330" y1={y} x2="452" y2={y} stroke={sage} strokeWidth="1.5" />
          <path d={`M452 ${y}l-11 -5v10z`} fill={sage} />
        </g>
      ))}

      <text
        x="391"
        y="345"
        fill={dim}
        fontFamily={mono}
        fontSize="7.5"
        letterSpacing="1.8"
        textAnchor="middle"
      >
        EXPRESSION
      </text>

    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* LoanFlow — five Mule apps connected by RabbitMQ queues            */
/* ------------------------------------------------------------------ */
export function LoanFlowArt() {
  const apps = [
    { x: 40, y: 120, title: "intake-exp", note: "8702 · Experience" },
    { x: 290, y: 120, title: "document-proc", note: "8703 · Process" },
    { x: 540, y: 120, title: "scoring-proc", note: "8704 · Process" },
    { x: 165, y: 300, title: "notification-proc", note: "8705 · Process" },
    { x: 415, y: 300, title: "system-api", note: "8701 · System" },
  ];
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Pixel-art schematic: five MuleSoft applications connected by RabbitMQ queues">
      <Backdrop id="paGridL" />
      <Caption text="LOANFLOW / API-LED ORCHESTRATION" meta="MULESOFT · RABBITMQ" />
      {apps.map((a) => (
        <g key={a.title}>
          <rect x={a.x} y={a.y} width="210" height="62" fill="#171b12" stroke={hair} />
          <rect x={a.x} y={a.y} width="3" height="62" fill={sage} />
          <text x={a.x + 14} y={a.y + 22} fill={cream} fontFamily={display} fontSize="14">
            {a.title}
          </text>
          <text x={a.x + 14} y={a.y + 42} fill={dim} fontFamily={mono} fontSize="7.5" letterSpacing="1">
            {a.note}
          </text>
        </g>
      ))}
      <g stroke={sage} strokeOpacity="0.45" strokeWidth="1.5" fill="none">
        <path d="M250 151H282" />
        <path d="M500 151H532" />
        <path d="M395 182V292" />
        <path d="M540 182V292" />
      </g>
      <text x="400" y="240" fill={dim} fontFamily={mono} fontSize="8" textAnchor="middle" letterSpacing="2">
        loan.verify.q / loan.score.q / loan.decision.q
      </text>
    </svg>
  );
}

export default function ProjectPixelArt({ id }: { id: string }) {
  if (id === "loanflow") return <LoanFlowArt />;
  if (id === "agro-veritas") return <AgroVeritasArt />;
  if (id === "facepaint") return <FacePaintArt />;
  return <GritSenseArt />;
}

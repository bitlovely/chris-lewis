import { useId } from "react"

const boxes = [
  {
    x: 28,
    y: 72,
    index: "01",
    title: "Applications",
    note: "Web and desktop",
    line: "M 204 111 H 236 V 196",
  },
  {
    x: 316,
    y: 72,
    index: "02",
    title: "Cloud",
    note: "Azure and cost",
    line: "M 316 111 H 284 V 196",
  },
  {
    x: 28,
    y: 286,
    index: "03",
    title: "Infrastructure",
    note: "Design and run",
    line: "M 204 325 H 236 V 252",
  },
  {
    x: 316,
    y: 286,
    index: "04",
    title: "Microsoft",
    note: "365 and identity",
    line: "M 316 325 H 284 V 252",
  },
]

export function SystemSheet() {
  const rawId = useId()
  const patternId = `grid-${rawId.replace(/:/g, "")}`

  return (
    <figure className="border border-ink/15 bg-card">
      <svg
        viewBox="0 0 520 470"
        role="img"
        aria-labelledby={`${patternId}-title ${patternId}-desc`}
        className="h-auto w-full"
      >
        <title id={`${patternId}-title`}>The practice, applications first</title>
        <desc id={`${patternId}-desc`}>
          Web and desktop applications, then cloud, infrastructure, and
          Microsoft.
        </desc>
        <defs>
          <pattern
            id={patternId}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#1a1814"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect x="8" y="8" width="504" height="454" fill={`url(#${patternId})`} />
        <rect
          x="8"
          y="8"
          width="504"
          height="454"
          fill="none"
          stroke="#1a1814"
          strokeOpacity="0.45"
        />
        <rect
          x="14"
          y="14"
          width="492"
          height="442"
          fill="none"
          stroke="#1a1814"
          strokeOpacity="0.2"
        />
        <CornerMarks />
        <text
          x="28"
          y="46"
          fill="#4f4a42"
          fontFamily="var(--font-plex), ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1.5"
        >
          DWG 01
        </text>
        <text
          x="492"
          y="46"
          textAnchor="end"
          fill="#4f4a42"
          fontFamily="var(--font-plex), ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1.5"
        >
          REV A
        </text>
        {boxes.map((box) => (
          <g key={box.index}>
            <path
              d={box.line}
              fill="none"
              stroke="#1a1814"
              strokeWidth="1.25"
              className="sheet-line"
            />
            <rect
              x={box.x}
              y={box.y}
              width="176"
              height="78"
              fill="#f7f4ee"
              stroke="#1a1814"
              strokeWidth="1.25"
            />
            <text
              x={box.x + 14}
              y={box.y + 22}
              fill="#0c5a48"
              fontFamily="var(--font-plex), ui-monospace, monospace"
              fontSize="11"
              letterSpacing="1.2"
            >
              {box.index}
            </text>
            <text
              x={box.x + 14}
              y={box.y + 44}
              fill="#1a1814"
              fontFamily="var(--font-fraunces), Georgia, serif"
              fontSize="16"
            >
              {box.title}
            </text>
            <text
              x={box.x + 14}
              y={box.y + 62}
              fill="#4f4a42"
              fontFamily="var(--font-outfit), ui-sans-serif, sans-serif"
              fontSize="12"
            >
              {box.note}
            </text>
          </g>
        ))}
        <rect x="210" y="196" width="100" height="56" fill="#0c5a48" />
        <text
          x="260"
          y="220"
          textAnchor="middle"
          fill="#f3efe6"
          fontFamily="var(--font-fraunces), Georgia, serif"
          fontSize="18"
        >
          Lewis
        </text>
        <text
          x="260"
          y="238"
          textAnchor="middle"
          fill="#b7e4d6"
          fontFamily="var(--font-plex), ui-monospace, monospace"
          fontSize="9"
          letterSpacing="1.4"
        >
          ONE PRACTICE
        </text>
        <line
          x1="28"
          y1="392"
          x2="492"
          y2="392"
          stroke="#1a1814"
          strokeOpacity="0.25"
        />
        <text
          x="28"
          y="416"
          fill="#1a1814"
          fontFamily="var(--font-plex), ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1.4"
        >
          UNITED STATES
        </text>
        <text
          x="492"
          y="416"
          textAnchor="end"
          fill="#4f4a42"
          fontFamily="var(--font-plex), ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1.2"
        >
          APPLICATIONS · CLOUD · AZURE
        </text>
      </svg>
      <figcaption className="border-t border-ink/10 px-4 py-3 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">
        Applications first, then cloud, infrastructure, and Microsoft
      </figcaption>
    </figure>
  )
}

function CornerMarks() {
  const marks = [
    { x: 22, y: 22 },
    { x: 498, y: 22 },
    { x: 22, y: 448 },
    { x: 498, y: 448 },
  ]
  return (
    <g stroke="#0c5a48" strokeWidth="1.25" aria-hidden>
      {marks.map((mark) => (
        <path
          key={`${mark.x}-${mark.y}`}
          d={`M ${mark.x - 6} ${mark.y} H ${mark.x + 6} M ${mark.x} ${mark.y - 6} V ${mark.y + 6}`}
        />
      ))}
    </g>
  )
}

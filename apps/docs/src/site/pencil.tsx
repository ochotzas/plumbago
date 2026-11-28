import { type ReactNode, useLayoutEffect, useRef, useState } from "react"

type Pose = "wave" | "shrug" | "point" | "lean"

type PoseShape = { tilt: number; brows: string; mouth: string; arms: string[]; hands: [number, number][] }

const poses: Record<Pose, PoseShape> = {
  wave: {
    tilt: -4,
    brows: "M38 64 q4 -3 8 -1 M54 63 q4 -2 8 1",
    mouth: "M45 84 q5 5 10 0",
    arms: ["M30 96 Q18 90 14 74", "M70 98 Q78 106 80 116"],
    hands: [
      [13, 70],
      [81, 119],
    ],
  },
  shrug: {
    tilt: 0,
    brows: "M38 61 l8 2 M62 61 l-8 2",
    mouth: "M45 86 q2.5 -2 5 0 t5 0",
    arms: ["M30 98 Q18 98 14 86", "M70 98 Q82 98 86 86"],
    hands: [
      [13, 82],
      [87, 82],
    ],
  },
  point: {
    tilt: 4,
    brows: "M38 63 q4 -2 8 0 M54 63 q4 -2 8 0",
    mouth: "M46 84 q4 4 8 0",
    arms: ["M30 100 Q22 108 21 118", "M70 94 Q84 90 96 84"],
    hands: [
      [20, 121],
      [99, 83],
    ],
  },
  lean: {
    tilt: -10,
    brows: "M38 64 q4 -2 8 0 M54 62 q4 -3 8 -1",
    mouth: "M45 84 q6 4 11 -1",
    arms: ["M30 98 Q22 104 24 112", "M70 92 Q80 84 86 72"],
    hands: [
      [25, 115],
      [87, 69],
    ],
  },
}

type HBProps = { pose?: Pose; look?: { x: number; y: number }; className?: string }

export function HB({ pose = "wave", look, className = "" }: HBProps) {
  const [blinking, setBlinking] = useState(false)
  const shape = poses[pose]
  const body = "fill-surface stroke-ink"
  const line = "fill-none stroke-ink"
  const clamp = (value: number) => Math.max(-1, Math.min(1, value))
  const gaze = look ? `${clamp(look.x) * 2}px ${clamp(look.y) * 1.5}px` : undefined
  return (
    <svg
      viewBox="0 0 100 170"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`overflow-visible ${className}`}
      onPointerEnter={() => setBlinking(true)}
      aria-hidden="true"
    >
      <g transform={`rotate(${shape.tilt} 50 160)`}>
        <path className={line} d="M42 150 L40 162 M58 150 L60 162 M35 163 h7 M58 163 h7" />
        {shape.arms.map((d) => (
          <path key={d} className={line} d={d} />
        ))}
        {shape.hands.map(([x, y]) => (
          <circle key={`${x}-${y}`} className={body} cx={x} cy={y} r={3.2} />
        ))}
        <path className={body} d="M30 50 L50 10 L70 50 Z" />
        <path className="fill-ink" d="M45.4 19.2 L50 10 L54.6 19.2 Q50 21.4 45.4 19.2 Z" />
        <rect className={body} x="30" y="50" width="40" height="86" rx="5" />
        <path className={line} d="M30 51 q5 4.5 10 0 t10 0 t10 0 t10 0" />
        <path className="fill-track stroke-ink" d="M30 136 H70 V142 a9 9 0 0 1 -9 9 H39 a9 9 0 0 1 -9 -9 Z" />
        <path className={line} d={shape.brows} />
        <g
          className={`transition-[translate] duration-fast ease-out [transform-box:fill-box] [transform-origin:center] ${blinking ? "animate-hb-blink" : ""}`}
          style={{ translate: gaze }}
          onAnimationEnd={() => setBlinking(false)}
        >
          <ellipse className="fill-ink" cx="42" cy="73" rx="3.4" ry="4.4" />
          <ellipse className="fill-ink" cx="58" cy="73" rx="3.4" ry="4.4" />
          <circle className="fill-surface" cx="43.3" cy="71.4" r="1.1" />
          <circle className="fill-surface" cx="59.3" cy="71.4" r="1.1" />
        </g>
        <path className={line} d={shape.mouth} />
        <text x="50" y="124" textAnchor="middle" className="fill-ink stroke-none font-sans text-[11px] font-bold tracking-[0.04em]">
          HB
        </text>
      </g>
    </svg>
  )
}

type Box = { left: number; top: number; right: number; bottom: number }

const nearestPoint = (box: Box, x: number, y: number) => ({
  x: Math.min(Math.max(x, box.left), box.right),
  y: Math.min(Math.max(y, box.top), box.bottom),
})

function arrowPath(from: Box, to: Box) {
  const toCenter = { x: (to.left + to.right) / 2, y: (to.top + to.bottom) / 2 }
  const start = nearestPoint(from, toCenter.x, toCenter.y)
  const end = nearestPoint(to, start.x, start.y)
  const dx = end.x - start.x
  const dy = end.y - start.y
  const length = Math.hypot(dx, dy) || 1
  const ux = dx / length
  const uy = dy / length
  const gap = 8
  const a = { x: start.x + ux * gap, y: start.y + uy * gap }
  const b = { x: end.x - ux * gap, y: end.y - uy * gap }
  const bow = Math.min(36, length * 0.28)
  const c1 = { x: a.x + dx * 0.3 - uy * bow, y: a.y + dy * 0.3 + ux * bow }
  const c2 = { x: a.x + dx * 0.75 - uy * bow * 0.5, y: a.y + dy * 0.75 + ux * bow * 0.5 }
  const angle = Math.atan2(b.y - c2.y, b.x - c2.x)
  const head = (turn: number) => `${b.x - 11 * Math.cos(angle + turn)} ${b.y - 11 * Math.sin(angle + turn)}`
  return {
    shaft: `M${a.x} ${a.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${b.x} ${b.y}`,
    head: `M${head(0.5)} L${b.x} ${b.y} L${head(-0.45)}`,
  }
}

const relativeBox = (rect: DOMRect, origin: DOMRect): Box => ({
  left: rect.left - origin.left,
  top: rect.top - origin.top,
  right: rect.right - origin.left,
  bottom: rect.bottom - origin.top,
})

function useArrow(pointsTo: string | undefined) {
  const noteRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const [arrow, setArrow] = useState<{ shaft: string; head: string }>()

  useLayoutEffect(() => {
    const note = noteRef.current
    const text = textRef.current
    if (!pointsTo || !note || !text) return
    const scope = note.closest("[data-pencil-scope]") ?? document
    const draw = () => {
      const target = scope.querySelector(pointsTo)
      if (!target) return setArrow(undefined)
      const origin = note.getBoundingClientRect()
      setArrow(arrowPath(relativeBox(text.getBoundingClientRect(), origin), relativeBox(target.getBoundingClientRect(), origin)))
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(document.body)
    if (scope instanceof Element) observer.observe(scope)
    void document.fonts.ready.then(draw)
    return () => observer.disconnect()
  }, [pointsTo])

  return { noteRef, textRef, arrow }
}

type PencilNoteProps = {
  children: ReactNode
  pointsTo?: string
  className?: string
  tilt?: "left" | "right"
}

export function PencilNote({ children, pointsTo, className = "", tilt = "left" }: PencilNoteProps) {
  const { noteRef, textRef, arrow } = useArrow(pointsTo)
  return (
    <div ref={noteRef} className={`relative ${className}`}>
      <p ref={textRef} className={`inline-block max-w-[26ch] font-hand text-[22px] leading-[1.1] text-ink-2 ${tilt === "left" ? "-rotate-2" : "rotate-1"}`}>
        {children}
      </p>
      {arrow && (
        <svg className="pointer-events-none absolute inset-0 hidden size-full overflow-visible sm:block" aria-hidden="true">
          <path d={arrow.shaft} className="fill-none stroke-ink-2" strokeWidth={1.8} strokeLinecap="round" />
          <path d={arrow.head} className="fill-none stroke-ink-2" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  )
}

export function Signature() {
  return (
    <span className="inline-flex items-center gap-2 font-hand text-[22px] text-ink-2">
      <HB className="h-11 w-auto" />— HB
    </span>
  )
}

import { type ReactNode, useLayoutEffect, useRef, useState } from "react"

type Pose = "wave" | "shrug" | "point"

const arms: Record<Pose, string[]> = {
  wave: ["M24 82 Q14 76 9 62", "M6 58 l3 4 l4 -2", "M56 82 Q63 90 64 98"],
  shrug: ["M24 80 Q12 80 9 70", "M5 69 h8", "M56 80 Q68 80 71 70", "M67 69 h8"],
  point: ["M24 82 Q16 90 16 98", "M56 78 Q66 74 76 70", "M72 66 l5 4 l-3 5"],
}

export function HB({ pose = "wave", className = "" }: { pose?: Pose; className?: string }) {
  const body = "fill-surface stroke-ink"
  const line = "fill-none stroke-ink"
  const soft = "fill-none stroke-ink-3"
  return (
    <svg viewBox="0 0 80 150" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={`overflow-visible ${className}`} aria-hidden="true">
      <path className={body} d="M24 44 L40 10 L56 44 Z" />
      <path className="fill-ink" d="M36.4 17.6 L40 10 L43.6 17.6 Q40 19.5 36.4 17.6 Z" />
      <rect className={body} x="24" y="44" width="32" height="70" rx="2" />
      <path className={line} d="M24 44 q4 4 8 0 t8 0 t8 0 t8 0" />
      <path className={soft} strokeWidth={1.6} d="M34.5 48 V112 M45.5 48 V112" />
      <circle className="fill-ink" cx="34" cy="64" r="2.6" />
      <circle className="fill-ink" cx="46" cy="64" r="2.6" />
      <path className={line} d={pose === "shrug" ? "M36.5 73 h7" : "M36.5 71 q3.5 3 7 0"} />
      <text x="40" y="98" textAnchor="middle" className="fill-ink stroke-none font-sans text-[10px] font-bold tracking-[0.02em]">
        HB
      </text>
      <rect className={body} x="24" y="114" width="32" height="11" rx="1.5" />
      <path className={soft} strokeWidth={1.6} d="M24 119.5 H56" />
      <path className={body} d="M24 125 H56 V134 a6 6 0 0 1 -6 6 H30 a6 6 0 0 1 -6 -6 Z" />
      {arms[pose].map((d) => (
        <path key={d} className={line} d={d} />
      ))}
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

import { type CSSProperties, useEffect, useRef } from "react"

const hexagon = "32,11.1 41.01,16.3 41.01,26.7 32,31.9 22.99,26.7 22.99,16.3"
const bundle = [
  "32,11.1 41.01,16.3 41.01,26.7 32,31.9 22.99,26.7 22.99,16.3",
  "20,31.9 29.01,37.1 29.01,47.5 20,52.7 10.99,47.5 10.99,37.1",
  "44,31.9 53.01,37.1 53.01,47.5 44,52.7 34.99,47.5 34.99,37.1",
]

type Shape = {
  kind: "hexagon" | "bundle"
  left: string
  top: number
  size: number
  depth: number
  drift: [number, number]
  turn: number
  seconds: number
  delay: number
}

const shapes: Shape[] = [
  { kind: "bundle", left: "5%", top: 40, size: 230, depth: 0.55, drift: [36, 26], turn: 14, seconds: 38, delay: 0 },
  { kind: "hexagon", left: "78%", top: 10, size: 340, depth: 0.85, drift: [-40, 34], turn: -20, seconds: 50, delay: -12 },
  { kind: "hexagon", left: "26%", top: 420, size: 44, depth: 0.1, drift: [28, -30], turn: 40, seconds: 26, delay: -6 },
  { kind: "bundle", left: "60%", top: 380, size: 150, depth: 0.35, drift: [-30, -24], turn: -12, seconds: 40, delay: -20 },
  { kind: "hexagon", left: "88%", top: 640, size: 70, depth: 0.15, drift: [-24, 28], turn: 30, seconds: 30, delay: -9 },
  { kind: "hexagon", left: "6%", top: 700, size: 260, depth: 0.7, drift: [34, -20], turn: -18, seconds: 46, delay: -16 },
  { kind: "hexagon", left: "46%", top: 30, size: 36, depth: 0.05, drift: [20, 24], turn: 50, seconds: 24, delay: -4 },
  { kind: "bundle", left: "36%", top: 880, size: 96, depth: 0.2, drift: [26, 18], turn: 22, seconds: 34, delay: -14 },
  { kind: "hexagon", left: "70%", top: 860, size: 190, depth: 0.5, drift: [-22, -30], turn: -26, seconds: 42, delay: -24 },
  { kind: "hexagon", left: "18%", top: 1080, size: 56, depth: 0.12, drift: [18, -22], turn: 36, seconds: 28, delay: -2 },
]

const blurFor = (depth: number) => Math.round(1 + depth * 11)
const opacityFor = (depth: number) => 0.075 - depth * 0.035

export function HomeBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const update = () => {
      frame = 0
      layer.style.setProperty("--scroll", String(window.scrollY))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 -right-gutter left-0 -z-10 h-[1500px] overflow-hidden [--scroll:0] [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]"
    >
      {shapes.map((shape) => (
        <div
          key={`${shape.left}-${shape.top}`}
          className="absolute will-change-transform"
          style={
            {
              left: shape.left,
              top: shape.top,
              width: shape.size,
              height: shape.size,
              transform: `translateY(calc(var(--scroll) * ${((shape.depth - 0.2) * 0.6).toFixed(3)}px)) rotate(calc(var(--scroll) * ${((1 - shape.depth) * 0.03).toFixed(4)}deg))`,
            } as CSSProperties
          }
        >
          <svg
            aria-hidden="true"
            viewBox="4 4 56 56"
            strokeWidth={3}
            strokeLinejoin="round"
            className="size-full animate-hex-drift fill-ink stroke-ink"
            style={
              {
                opacity: opacityFor(shape.depth),
                filter: `blur(${blurFor(shape.depth)}px)`,
                animationDuration: `${Math.round(shape.seconds * 0.45)}s`,
                animationDelay: `${Math.round(shape.delay * 0.45)}s`,
                "--drift-x": `${shape.drift[0] * 1.6}px`,
                "--drift-y": `${shape.drift[1] * 1.6}px`,
                "--turn": `${shape.turn}deg`,
              } as CSSProperties
            }
          >
            {shape.kind === "bundle" ? (
              bundle.map((points) => <polygon key={points} points={points} />)
            ) : (
              <polygon points={hexagon} transform="translate(0 10.8)" />
            )}
          </svg>
        </div>
      ))}
    </div>
  )
}

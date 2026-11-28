import type { CSSProperties } from "react"

const hexagon = "32,11.1 41.01,16.3 41.01,26.7 32,31.9 22.99,26.7 22.99,16.3"
const bundle = [
  "32,11.1 41.01,16.3 41.01,26.7 32,31.9 22.99,26.7 22.99,16.3",
  "20,31.9 29.01,37.1 29.01,47.5 20,52.7 10.99,47.5 10.99,37.1",
  "44,31.9 53.01,37.1 53.01,47.5 44,52.7 34.99,47.5 34.99,37.1",
]

type Shape = {
  kind: "hexagon" | "bundle"
  left: string
  top: string
  size: number
  blur: number
  opacity: number
  drift: [number, number]
  turn: number
  seconds: number
  delay: number
}

const shapes: Shape[] = [
  { kind: "bundle", left: "4%", top: "6%", size: 200, blur: 6, opacity: 0.06, drift: [36, 26], turn: 14, seconds: 38, delay: 0 },
  { kind: "hexagon", left: "76%", top: "3%", size: 170, blur: 9, opacity: 0.05, drift: [-40, 34], turn: -20, seconds: 44, delay: -12 },
  { kind: "hexagon", left: "24%", top: "40%", size: 90, blur: 3, opacity: 0.06, drift: [28, -30], turn: 30, seconds: 32, delay: -6 },
  { kind: "bundle", left: "64%", top: "36%", size: 240, blur: 12, opacity: 0.045, drift: [-30, -24], turn: -12, seconds: 50, delay: -20 },
  { kind: "hexagon", left: "84%", top: "58%", size: 110, blur: 4, opacity: 0.06, drift: [-24, 28], turn: 24, seconds: 36, delay: -9 },
  { kind: "hexagon", left: "8%", top: "62%", size: 150, blur: 8, opacity: 0.045, drift: [34, -20], turn: -18, seconds: 42, delay: -16 },
  { kind: "hexagon", left: "46%", top: "8%", size: 70, blur: 2, opacity: 0.05, drift: [20, 24], turn: 40, seconds: 28, delay: -4 },
]

export function HomeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 -right-gutter left-0 -z-10 h-[1100px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
    >
      {shapes.map((shape) => (
        <svg
          key={`${shape.left}-${shape.top}`}
          aria-hidden="true"
          viewBox="4 4 56 56"
          strokeWidth={3}
          strokeLinejoin="round"
          className="absolute animate-hex-drift fill-ink stroke-ink will-change-transform"
          style={
            {
              left: shape.left,
              top: shape.top,
              width: shape.size,
              height: shape.size,
              opacity: shape.opacity,
              filter: `blur(${shape.blur}px)`,
              animationDuration: `${shape.seconds}s`,
              animationDelay: `${shape.delay}s`,
              "--drift-x": `${shape.drift[0]}px`,
              "--drift-y": `${shape.drift[1]}px`,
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
      ))}
    </div>
  )
}

import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, useEffect, useState } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const STAGGER_MS = 25

export type StatProps = PartProps<"div">

export function Stat({ className, ...props }: StatProps) {
  return <div data-slot="stat" className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-3", className)} {...props} />
}

export type StatValueProps = Omit<PartProps<"span">, "children"> & {
  children: string | number
}

type Ghost = { id: number; character: string }

type GhostState = { text: string; nextId: number; ghosts: Ghost[] }

const slotStyle = "grid grid-cols-[1fr] opacity-100 transition-[grid-template-columns,opacity] duration-spring ease-spring motion-reduce:transition-none"
const enteringStyle = "starting:grid-cols-[0fr] starting:opacity-0"
const leavingStyle = "grid-cols-[0fr] opacity-0 starting:grid-cols-[1fr] starting:opacity-100"

export function StatValue({ children, className, ...props }: StatValueProps) {
  const text = String(children)
  const characters = [...text]
  const [ready, setReady] = useState(false)
  const [state, setState] = useState<GhostState>({ text, nextId: 0, ghosts: [] })

  if (text !== state.text) {
    const removed = [...state.text].slice(0, Math.max(0, state.text.length - characters.length))
    setState({
      text,
      nextId: state.nextId + removed.length,
      ghosts: [...state.ghosts, ...removed.map((character, index) => ({ id: state.nextId + index, character }))],
    })
  }

  useEffect(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    if (state.ghosts.length === 0) return
    const timeout = setTimeout(() => setState((current) => ({ ...current, ghosts: [] })), 500)
    return () => clearTimeout(timeout)
  }, [state.ghosts])

  return (
    <span data-slot="stat-value" className={cn("inline-flex h-[1lh] overflow-clip text-stat font-bold text-ink tabular-nums", className)} {...props}>
      <span className="sr-only">{text}</span>
      {state.ghosts.map((ghost) => (
        <span key={`ghost-${ghost.id}`} aria-hidden="true" className={cn(slotStyle, leavingStyle)}>
          <span className="min-w-0 overflow-clip">
            <StatCharacter character={ghost.character} delay={0} />
          </span>
        </span>
      ))}
      {characters.map((character, index) => {
        const fromRight = characters.length - 1 - index
        return (
          <span key={fromRight} aria-hidden="true" className={cn(slotStyle, ready && enteringStyle)}>
            <span className="min-w-0 overflow-clip">
              <StatCharacter character={character} delay={fromRight * STAGGER_MS} />
            </span>
          </span>
        )
      })}
    </span>
  )
}

function StatCharacter({ character, delay }: { character: string; delay: number }) {
  return /^\d$/.test(character) ? <StatDigit digit={Number(character)} delay={delay} /> : <span>{character}</span>
}

function StatDigit({ digit, delay }: { digit: number; delay: number }) {
  return (
    <span data-slot="stat-digit" className="inline-flex h-[1lh] overflow-clip">
      <span
        className="flex flex-col transition-transform duration-spring ease-spring motion-reduce:transition-none"
        style={{ transform: `translateY(calc(${digit} * -1lh))`, transitionDelay: `${delay}ms` }}
      >
        {DIGITS.map((value) => (
          <span key={value} className="block h-[1lh]">
            {value}
          </span>
        ))}
      </span>
    </span>
  )
}

export function StatLabel({ className, ...props }: PartProps<"span">) {
  return <span data-slot="stat-label" className={cn("text-footnote text-ink-2", className)} {...props} />
}

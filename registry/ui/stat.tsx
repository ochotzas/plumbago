import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const STAGGER_MS = 25
const ROLL_MS = 350
const LEAVE_MS = 500
const MAX_ROLL_BLUR_PX = 2

export type StatProps = PartProps<"div">

export function Stat({ className, ...props }: StatProps) {
  return <div data-slot="stat" className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-3", className)} {...props} />
}

export type StatValueProps = Omit<PartProps<"span">, "children"> & {
  children: string | number
}

type Slot = { key: string; character: string; position: number; leaving: boolean }

type SlotState = { text: string; nextLeavingId: number; slots: Slot[] }

const isDigit = (character: string) => /^\d$/.test(character)

function slotsFor(text: string): Slot[] {
  const characters = [...text]
  return characters.map((character, index) => {
    const position = characters.length - 1 - index
    return { key: `${position}:${isDigit(character) ? "digit" : character}`, character, position, leaving: false }
  })
}

function nextSlotState(state: SlotState, text: string): SlotState {
  const arriving = slotsFor(text)
  const arrivingKeys = new Set(arriving.map((slot) => slot.key))
  let nextLeavingId = state.nextLeavingId
  const leaving = state.slots
    .filter((slot) => slot.leaving || !arrivingKeys.has(slot.key))
    .map((slot) => (slot.leaving ? slot : { ...slot, key: `leaving-${nextLeavingId++}`, leaving: true }))
  const slots = [...leaving, ...arriving].sort((a, b) => b.position - a.position || Number(b.leaving) - Number(a.leaving))
  return { text, nextLeavingId, slots }
}

const slotStyle = cn(
  "grid grid-cols-[1fr] opacity-100 transition-[grid-template-columns,opacity,filter] duration-spring ease-spring",
  "motion-reduce:transition-opacity",
)
const arrivingStyle = "starting:grid-cols-[0fr] starting:opacity-0 motion-safe:starting:blur-[3px]"
const leavingStyle = cn(
  "grid-cols-[0fr] opacity-0 duration-base ease-in motion-safe:blur-[3px]",
  "starting:grid-cols-[1fr] starting:opacity-100 motion-safe:starting:blur-none",
)

export function StatValue({ children, className, ...props }: StatValueProps) {
  const text = String(children)
  const [mounted, setMounted] = useState(false)
  const [state, setState] = useState<SlotState>(() => ({ text, nextLeavingId: 0, slots: slotsFor(text) }))

  if (text !== state.text) setState(nextSlotState(state, text))

  useEffect(() => {
    setMounted(true)
  }, [])

  const leavingKeys = state.slots
    .filter((slot) => slot.leaving)
    .map((slot) => slot.key)
    .join()

  useEffect(() => {
    if (!leavingKeys) return
    const timeout = setTimeout(() => setState((current) => ({ ...current, slots: current.slots.filter((slot) => !slot.leaving) })), LEAVE_MS)
    return () => clearTimeout(timeout)
  }, [leavingKeys])

  return (
    <span data-slot="stat-value" className={cn("inline-flex h-[1lh] overflow-clip text-stat font-bold text-ink tabular-nums", className)} {...props}>
      <span className="sr-only">{text}</span>
      {state.slots.map((slot) => (
        <span key={slot.key} aria-hidden="true" className={cn(slotStyle, slot.leaving ? leavingStyle : mounted && arrivingStyle)}>
          <span className="min-w-0 overflow-clip">
            {isDigit(slot.character) ? <StatDigit digit={Number(slot.character)} delay={slot.position * STAGGER_MS} /> : <span>{slot.character}</span>}
          </span>
        </span>
      ))}
    </span>
  )
}

function StatDigit({ digit, delay }: { digit: number; delay: number }) {
  const columnRef = useRef<HTMLSpanElement>(null)
  const previousDigit = useRef(digit)

  useLayoutEffect(() => {
    const column = columnRef.current
    const distance = Math.abs(digit - previousDigit.current)
    previousDigit.current = digit
    if (!column || distance === 0 || typeof column.animate !== "function") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const blur = Math.min(MAX_ROLL_BLUR_PX, distance * 0.5)
    column.animate([{ filter: "blur(0px)" }, { filter: `blur(${blur}px)`, offset: 0.3 }, { filter: "blur(0px)" }], {
      duration: ROLL_MS,
      delay,
      easing: "ease-out",
    })
  }, [digit, delay])

  return (
    <span data-slot="stat-digit" className="inline-flex h-[1lh] overflow-clip">
      <span
        ref={columnRef}
        className={cn(
          "flex translate-y-[calc(var(--stat-digit)*-1lh)] flex-col transition-transform duration-spring ease-spring",
          "motion-reduce:grid motion-reduce:translate-y-0 motion-reduce:transition-none",
        )}
        style={{ "--stat-digit": digit, transitionDelay: `${delay}ms` } as CSSProperties}
      >
        {DIGITS.map((value) => (
          <span
            key={value}
            data-current={value === digit ? "" : undefined}
            className={cn(
              "block h-[1lh]",
              "motion-reduce:col-start-1 motion-reduce:row-start-1 motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-base motion-reduce:data-current:opacity-100",
            )}
          >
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

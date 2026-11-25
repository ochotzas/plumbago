import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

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

export function StatValue({ children, className, ...props }: StatValueProps) {
  const text = String(children)
  const characters = [...text]
  return (
    <span data-slot="stat-value" className={cn("inline-flex h-[1lh] overflow-clip text-stat font-bold text-ink tabular-nums", className)} {...props}>
      <span className="sr-only">{text}</span>
      {characters.map((character, index) => {
        const fromRight = characters.length - 1 - index
        const key = `${fromRight}`
        return /^\d$/.test(character) ? (
          <StatDigit key={key} digit={Number(character)} delay={fromRight * STAGGER_MS} />
        ) : (
          <span key={key} aria-hidden="true">
            {character}
          </span>
        )
      })}
    </span>
  )
}

function StatDigit({ digit, delay }: { digit: number; delay: number }) {
  return (
    <span aria-hidden="true" data-slot="stat-digit" className="inline-flex h-[1lh] overflow-clip">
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

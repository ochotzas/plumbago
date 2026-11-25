import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type SpinnerProps = Omit<ComponentProps<"span">, "className" | "children"> & {
  label?: string
  className?: string
}

export function Spinner({ label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={label}
      className={cn("inline-grid size-5 shrink-0 place-items-center text-ink-2", className)}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-full animate-spin-turn fill-none stroke-current">
        <circle cx="10" cy="10" r="7.5" strokeWidth="2.25" className="opacity-25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
    </span>
  )
}

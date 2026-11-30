import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type SpinnerProps = Omit<ComponentProps<"span">, "className" | "children"> & {
  label?: string
  active?: boolean
  delay?: number
  className?: string
}

export function Spinner({ label = "Loading", active = true, delay = 300, className, style, ...props }: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      data-active={active ? "" : undefined}
      role="status"
      aria-label={active ? label : undefined}
      aria-hidden={active ? undefined : true}
      className={cn(
        "inline-grid size-5 shrink-0 place-items-center text-ink-2",
        "transition-[opacity,scale,filter] duration-spring ease-spring starting:opacity-0 motion-safe:starting:scale-80 motion-safe:starting:blur-[2px]",
        "not-data-active:opacity-0 not-data-active:delay-0 not-data-active:duration-base not-data-active:ease-in motion-safe:not-data-active:scale-80 motion-safe:not-data-active:blur-[2px]",
        className,
      )}
      style={{ transitionDelay: active ? `${delay}ms` : undefined, ...style }}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-full animate-spin-turn fill-none stroke-current">
        <circle cx="10" cy="10" r="7.5" strokeWidth="2.25" className="opacity-25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
    </span>
  )
}

import { Progress as BaseProgress } from "@base-ui/react/progress"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, Fragment, useState } from "react"

const MAX_SEGMENTS = 10

const layerIn = "transition-[opacity,filter] delay-100 duration-spring ease-spring"
const layerOut = "transition-[opacity,filter] opacity-0 delay-0 duration-[120ms] ease-in motion-safe:blur-[3px]"

export type ProgressProps = Omit<ComponentProps<typeof BaseProgress.Root>, "className" | "min"> & {
  className?: string
}

export function Progress({ value, max = 100, className, children, ...props }: ProgressProps) {
  const segmented = Number.isInteger(max) && max <= MAX_SEGMENTS
  const [held, setHeld] = useState({ value: value ?? 0, waiting: value === null, arrival: 0 })
  if (value === null && !held.waiting) setHeld({ ...held, waiting: true })
  if (value !== null && (held.waiting || value !== held.value)) {
    setHeld({ value, waiting: false, arrival: held.waiting ? held.arrival + 1 : held.arrival })
  }
  return (
    <BaseProgress.Root data-slot="progress" value={value} max={max} className={cn("flex w-full flex-col gap-3", className)} {...props}>
      {children}
      <BaseProgress.Track data-slot="progress-track" className={cn("relative h-2 w-full", !segmented && "rounded-full bg-track")}>
        <span
          data-slot="progress-amount"
          className={cn("absolute inset-0 flex", segmented ? "gap-[3px]" : "overflow-hidden rounded-full bg-track", value === null ? layerOut : layerIn)}
        >
          <Fragment key={held.arrival}>
            {segmented ? <ProgressSegments value={held.value} max={max} /> : <ProgressFill value={held.value} max={max} />}
          </Fragment>
        </span>
        <span
          data-slot="progress-sweep"
          className={cn("absolute inset-0 overflow-hidden rounded-full bg-track", value === null ? layerIn : cn(layerOut, "pointer-events-none"))}
        >
          <span
            className={cn(
              "block h-full w-[40%] animate-progress-sweep rounded-full bg-ink motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-60",
              value !== null && "[animation-play-state:paused]",
            )}
          />
        </span>
      </BaseProgress.Track>
    </BaseProgress.Root>
  )
}

export type ProgressLabelProps = Omit<ComponentProps<typeof BaseProgress.Label>, "className"> & {
  className?: string
}

export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return <BaseProgress.Label data-slot="progress-label" className={cn("flex items-baseline gap-2 text-footnote text-ink-2", className)} {...props} />
}

export type ProgressValueProps = Omit<ComponentProps<typeof BaseProgress.Value>, "className"> & {
  className?: string
}

export function ProgressValue({ className, ...props }: ProgressValueProps) {
  return <BaseProgress.Value data-slot="progress-value" className={cn("text-footnote text-ink-2 tabular-nums", className)} {...props} />
}

function ProgressSegments({ value, max }: { value: number; max: number }) {
  const positions = Array.from({ length: max }, (_, index) => index)
  return positions.map((position) => {
    const share = Math.min(Math.max(value - position, 0), 1)
    return (
      <span key={position} data-slot="progress-segment" className="h-full flex-1 overflow-hidden rounded-full bg-track">
        <span
          data-filled={share === 1 ? "" : undefined}
          className="block size-full origin-left bg-ink transition-[scale] duration-spring ease-spring"
          style={{ scale: `${share} 1` }}
        />
      </span>
    )
  })
}

function ProgressFill({ value, max }: { value: number; max: number }) {
  const fraction = Math.min(Math.max(value / max, 0), 1)
  return (
    <span
      data-slot="progress-fill"
      className="h-full w-full rounded-full bg-ink transition-[translate] duration-spring ease-spring"
      style={{ translate: `${(fraction - 1) * 100}% 0` }}
    />
  )
}

import { Progress as BaseProgress } from "@base-ui/react/progress"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

const MAX_SEGMENTS = 10

export type ProgressProps = Omit<ComponentProps<typeof BaseProgress.Root>, "className" | "children" | "min"> & {
  className?: string
}

export function Progress({ value, max = 100, className, ...props }: ProgressProps) {
  const segmented = value !== null && Number.isInteger(max) && max <= MAX_SEGMENTS
  return (
    <BaseProgress.Root data-slot="progress" value={value} max={max} className={cn("block w-full", className)} {...props}>
      <BaseProgress.Track data-slot="progress-track" className={cn("flex h-2 w-full overflow-hidden rounded-full", segmented ? "gap-[3px]" : "bg-track")}>
        {value === null ? <ProgressSweep /> : segmented ? <ProgressSegments value={value} max={max} /> : <ProgressFill value={value} max={max} />}
      </BaseProgress.Track>
    </BaseProgress.Root>
  )
}

function ProgressSweep() {
  return (
    <span
      data-slot="progress-sweep"
      className="h-full w-[40%] animate-progress-sweep rounded-full bg-ink motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-60"
    />
  )
}

function ProgressSegments({ value, max }: { value: number; max: number }) {
  const positions = Array.from({ length: max }, (_, index) => index)
  return positions.map((position) => (
    <span key={position} data-slot="progress-segment" className="h-full flex-1 overflow-hidden rounded-full bg-track">
      <span
        data-filled={position < value ? "" : undefined}
        className="block size-full origin-left scale-x-0 bg-ink transition-[scale] duration-spring ease-spring data-filled:scale-x-100"
      />
    </span>
  ))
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

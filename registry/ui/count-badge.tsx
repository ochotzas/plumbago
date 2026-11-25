import { cn } from "@plumbago/lib/cn"
import { CountSlot } from "@plumbago/lib/count-change"
import type { ComponentProps } from "react"

export type CountBadgeProps = Omit<ComponentProps<"span">, "className" | "children" | "role" | "aria-label"> & {
  label: string
  count?: number
  max?: number
  dot?: boolean
  className?: string
}

export function CountBadge({ label, count, max = 99, dot = false, className, ...props }: CountBadgeProps) {
  if (count !== undefined && count <= 0) return null

  return (
    <span
      data-slot="count-badge"
      role="img"
      data-dot={dot || undefined}
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 animate-pop-in items-center justify-center rounded-full bg-ink text-on-ink",
        dot ? "size-2" : "h-[18px] min-w-[18px] px-[5px] text-[12px] leading-none font-semibold tabular-nums",
        className,
      )}
      {...props}
    >
      {!dot && count !== undefined && <CountSlot text={count > max ? `${max}+` : String(count)} value={count} />}
    </span>
  )
}

export type CountBadgeAnchorProps = Omit<ComponentProps<"span">, "className"> & {
  className?: string
}

export function CountBadgeAnchor({ className, ...props }: CountBadgeAnchorProps) {
  return (
    <span
      data-slot="count-badge-anchor"
      className={cn(
        "relative inline-flex shrink-0 [&>[data-slot=count-badge]]:pointer-events-none [&>[data-slot=count-badge]]:absolute [&>[data-slot=count-badge]]:top-0 [&>[data-slot=count-badge]]:right-0 [&>[data-slot=count-badge][data-dot]]:top-2.5 [&>[data-slot=count-badge][data-dot]]:right-2.5 [&>[data-slot=count-badge]]:z-10",
        className,
      )}
      {...props}
    />
  )
}

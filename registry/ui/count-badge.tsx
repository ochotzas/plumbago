import { cn } from "@plumbago/lib/cn"
import { CountSlot } from "@plumbago/lib/count-change"
import { type ComponentProps, useEffect, useState } from "react"

const leavingDuration = 220

export type CountBadgeProps = Omit<ComponentProps<"span">, "className" | "children" | "role" | "aria-label"> & {
  label: string
  count?: number
  max?: number
  dot?: boolean
  open?: boolean
  className?: string
}

export function CountBadge({ label, count, max = 99, dot = false, open = true, className, ...props }: CountBadgeProps) {
  const visible = open && (count === undefined || count > 0)
  const [present, setPresent] = useState(visible)
  const [shownCount, setShownCount] = useState(count)
  const [shownLabel, setShownLabel] = useState(label)

  if (visible && !present) setPresent(true)
  if (visible && count !== shownCount) setShownCount(count)
  if (visible && label !== shownLabel) setShownLabel(label)
  const leaving = present && !visible

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => setPresent(false), leavingDuration)
    return () => clearTimeout(timer)
  }, [leaving])

  if (!present) return null

  return (
    <span
      data-slot="count-badge"
      role="img"
      data-dot={dot || undefined}
      data-leaving={leaving || undefined}
      aria-label={shownLabel}
      aria-hidden={leaving || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-ink text-on-ink",
        "transition-[opacity,scale,filter] duration-spring ease-spring starting:scale-50 starting:opacity-0 motion-safe:starting:blur-[4px]",
        "data-leaving:scale-50 data-leaving:opacity-0 data-leaving:duration-base data-leaving:ease-in motion-safe:data-leaving:blur-[4px]",
        dot ? "size-2" : "h-[18px] min-w-[18px] px-[5px] text-[12px] leading-none font-semibold tabular-nums",
        className,
      )}
      {...props}
    >
      {!dot && shownCount !== undefined && <CountSlot text={shownCount > max ? `${max}+` : String(shownCount)} value={shownCount} />}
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

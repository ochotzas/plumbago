import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, useEffect, useState } from "react"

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

type SlotItem = { id: number; text: string; direction?: "up" | "down"; exit?: "up" | "down" }

type SlotState = { text: string; value: number; nextId: number; items: SlotItem[] }

function CountSlot({ text, value }: { text: string; value: number }) {
  const [state, setState] = useState<SlotState>({ text, value, nextId: 1, items: [{ id: 0, text }] })

  if (text !== state.text) {
    const direction: "up" | "down" = value > state.value ? "up" : "down"
    setState({
      text,
      value,
      nextId: state.nextId + 1,
      items: [...state.items.map((item) => (item.exit ? item : { ...item, exit: direction })), { id: state.nextId, text, direction }],
    })
  }

  useEffect(() => {
    if (!state.items.some((item) => item.exit)) return
    const timeout = setTimeout(() => setState((current) => ({ ...current, items: current.items.filter((item) => !item.exit) })), 300)
    return () => clearTimeout(timeout)
  }, [state.items])

  return (
    <span data-slot="count-badge-value" className="relative inline-grid overflow-clip">
      {state.items.map((item) => (
        <span
          key={item.id}
          data-direction={item.direction}
          data-exit={item.exit}
          className={cn(
            "transition-[opacity,translate,filter] duration-spring ease-spring",
            "starting:data-[direction=up]:translate-y-[70%] starting:data-[direction=down]:-translate-y-[70%] starting:data-[direction]:opacity-0",
            "data-exit:absolute data-exit:inset-0 data-exit:text-center data-exit:opacity-0 data-exit:blur-[3px] data-exit:duration-[calc(var(--pb-dur-spring)*0.55)] data-exit:ease-out",
            "data-[exit=up]:-translate-y-[70%] data-[exit=down]:translate-y-[70%]",
          )}
        >
          {item.text}
        </span>
      ))}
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

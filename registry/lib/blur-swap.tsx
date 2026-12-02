import { cn } from "@plumbago/lib/cn"
import { useEffect, useState } from "react"

type SwapItem = { id: number; text: string; muted: boolean; exiting?: boolean }

export type BlurSwapProps = { text: string; muted?: boolean; live?: boolean; align?: "start" | "center" | "end"; id?: string; className?: string }

export function BlurSwap({ text, muted = false, live = false, align = "start", id, className }: BlurSwapProps) {
  const [state, setState] = useState<{ text: string; nextId: number; items: SwapItem[] }>({ text, nextId: 1, items: [{ id: 0, text, muted }] })

  if (text !== state.text) {
    setState({
      text,
      nextId: state.nextId + 1,
      items: [...state.items.map((item) => ({ ...item, exiting: true })), { id: state.nextId, text, muted }],
    })
  }

  useEffect(() => {
    if (!state.items.some((item) => item.exiting)) return
    const timeout = setTimeout(() => setState((current) => ({ ...current, items: current.items.filter((item) => !item.exiting) })), 260)
    return () => clearTimeout(timeout)
  }, [state.items])

  return (
    <span id={id} data-slot="blur-swap" aria-live={live ? "polite" : undefined} className={cn("relative grid", className)}>
      {state.items.map((item) => (
        <span
          key={item.id}
          data-fresh={item.id > 0 ? "" : undefined}
          data-muted={item.muted ? "" : undefined}
          data-exiting={item.exiting ? "" : undefined}
          aria-hidden={item.exiting || undefined}
          className={cn(
            "col-start-1 row-start-1 truncate transition-[opacity,translate,scale,filter] duration-spring ease-spring data-muted:text-ink-3 data-fresh:not-data-exiting:delay-100",
            "starting:data-fresh:translate-y-1.5 starting:data-fresh:scale-98 starting:data-fresh:opacity-0 starting:data-fresh:blur-[8px]",
            "data-exiting:absolute data-exiting:inset-0 data-exiting:-translate-y-1 data-exiting:scale-98 data-exiting:opacity-0 data-exiting:blur-[8px] data-exiting:duration-[180ms] data-exiting:ease-in",
            align !== "start" && "data-exiting:inset-x-auto data-exiting:w-max",
            align === "center" && "data-exiting:justify-self-center",
            align === "end" && "data-exiting:justify-self-end",
            "motion-reduce:starting:data-fresh:translate-y-0 motion-reduce:starting:data-fresh:scale-100 motion-reduce:starting:data-fresh:blur-none",
            "motion-reduce:data-exiting:translate-y-0 motion-reduce:data-exiting:scale-100 motion-reduce:data-exiting:blur-none",
          )}
        >
          {item.text}
        </span>
      ))}
    </span>
  )
}

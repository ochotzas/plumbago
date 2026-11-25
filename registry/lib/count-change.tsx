import { cn } from "@plumbago/lib/cn"
import { useEffect, useState } from "react"

type SlotItem = { id: number; text: string; direction?: "up" | "down"; exit?: "up" | "down" }

type SlotState = { text: string; value: number; nextId: number; items: SlotItem[] }

export function CountSlot({ text, value }: { text: string; value: number }) {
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
    <span data-slot="count-slot" className="relative inline-grid overflow-clip">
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
            "motion-reduce:starting:data-[direction]:translate-y-0 motion-reduce:data-exit:blur-none motion-reduce:data-[exit]:translate-y-0",
          )}
        >
          {item.text}
        </span>
      ))}
    </span>
  )
}

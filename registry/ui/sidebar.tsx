import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, type CSSProperties, useLayoutEffect, useRef, useState } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

type PillBox = { top: number; bottom: number; left: number; right: number; direction: "up" | "down" | "none" }

const leading = "var(--pb-dur-spring-fast) var(--pb-spring-fast)"
const trailing = "var(--pb-dur-spring-slow) var(--pb-spring-slow)"

const pillTransition: Record<PillBox["direction"], string | undefined> = {
  none: "none",
  up: `top ${leading}, bottom ${trailing}, left ${leading}, right ${leading}`,
  down: `top ${trailing}, bottom ${leading}, left ${leading}, right ${leading}`,
}

function useSidebarPill() {
  const navRef = useRef<HTMLElement | null>(null)
  const [pill, setPill] = useState<PillBox | null>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    let previous: PillBox | null = null
    const measure = () => {
      const item = nav.querySelector<HTMLElement>("[data-slot=sidebar-item][aria-current=page]")
      if (!item) {
        previous = null
        setPill(null)
        return
      }
      const navBox = nav.getBoundingClientRect()
      const box = item.getBoundingClientRect()
      const top = box.top - navBox.top
      const next: PillBox = {
        top,
        bottom: navBox.bottom - box.bottom,
        left: box.left - navBox.left,
        right: navBox.right - box.right,
        direction: previous === null ? "none" : top < previous.top ? "up" : top > previous.top ? "down" : "none",
      }
      if (previous && next.direction === "none") next.direction = previous.direction
      previous = next
      setPill(next)
    }
    measure()
    const mutations = new MutationObserver(measure)
    mutations.observe(nav, { subtree: true, attributes: true, attributeFilter: ["aria-current"], childList: true })
    const resize = new ResizeObserver(measure)
    resize.observe(nav)
    return () => {
      mutations.disconnect()
      resize.disconnect()
    }
  }, [])

  return { navRef, pill }
}

export function Sidebar({ className, children, ...props }: PartProps<"nav">) {
  const { navRef, pill } = useSidebarPill()
  const pillStyle: CSSProperties | undefined = pill
    ? { top: pill.top, bottom: pill.bottom, left: pill.left, right: pill.right, transition: pillTransition[pill.direction] }
    : undefined
  return (
    <nav ref={navRef} data-slot="sidebar" data-pill={pill ? "" : undefined} className={cn("relative isolate flex flex-col gap-6", className)} {...props}>
      {pill && (
        <span
          data-slot="sidebar-pill"
          aria-hidden="true"
          className="pointer-events-none absolute -z-10 rounded-md bg-surface motion-reduce:transition-none! in-[.on-surface]:bg-bg"
          style={pillStyle}
        />
      )}
      {children}
    </nav>
  )
}

export function SidebarGroup({ className, ...props }: PartProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("flex flex-col gap-0.5", className)} {...props} />
}

export function SidebarGroupLabel({ className, ...props }: PartProps<"h2">) {
  return <h2 data-slot="sidebar-group-label" className={cn("px-3 pb-1.5 text-footnote font-medium text-ink-2", className)} {...props} />
}

export type SidebarItemProps = Omit<useRender.ComponentProps<"a">, "className"> & {
  active?: boolean
  className?: string
}

export function SidebarItem({ render, active, className, ...props }: SidebarItemProps) {
  const dataAttributes = { "data-slot": "sidebar-item" }
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...dataAttributes,
        "aria-current": active ? "page" : undefined,
        className: cn(
          "group/sidebar-item relative flex h-11 w-full shrink-0 cursor-pointer items-center gap-3 rounded-md px-3 text-left text-[15px] text-ink-2 select-none md:h-10",
          "transition-colors duration-fast ease-out hover:not-aria-[current=page]:bg-press hover:text-ink [-webkit-tap-highlight-color:transparent]",
          "aria-[current=page]:bg-surface aria-[current=page]:text-ink in-[.on-surface]:aria-[current=page]:bg-bg [[data-pill]_&]:aria-[current=page]:bg-transparent",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
          "md:after:absolute md:after:inset-x-0 md:after:-inset-y-0.5 md:after:content-['']",
          className,
        ),
      },
      props,
    ),
  })
}

export function SidebarItemIcon({ className, ...props }: PartProps<"span">) {
  return <span data-slot="sidebar-item-icon" className={cn("grid size-5 shrink-0 place-items-center [&_svg]:size-5", className)} {...props} />
}

export function SidebarItemLabel({ className, children, ...props }: PartProps<"span">) {
  return (
    <span data-slot="sidebar-item-label" className={cn("grid min-w-0 flex-1", className)} {...props}>
      <span className="col-start-1 row-start-1 truncate group-aria-[current=page]/sidebar-item:font-semibold">{children}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 truncate font-semibold">
        {children}
      </span>
    </span>
  )
}

export function SidebarItemCount({ className, ...props }: PartProps<"span">) {
  return <span data-slot="sidebar-item-count" className={cn("shrink-0 text-footnote font-medium text-ink-2 tabular-nums", className)} {...props} />
}

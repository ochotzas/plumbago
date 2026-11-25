import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

export function Sidebar({ className, ...props }: PartProps<"nav">) {
  return <nav data-slot="sidebar" className={cn("flex flex-col gap-6", className)} {...props} />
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
          "relative flex h-11 w-full shrink-0 cursor-pointer items-center gap-3 rounded-md px-3 text-left text-[15px] md:h-10 text-ink-2 select-none",
          "transition-colors duration-fast ease-out hover:bg-press hover:text-ink [-webkit-tap-highlight-color:transparent]",
          "aria-[current=page]:bg-surface aria-[current=page]:font-semibold aria-[current=page]:text-ink in-[.on-surface]:aria-[current=page]:bg-bg",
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

export function SidebarItemLabel({ className, ...props }: PartProps<"span">) {
  return <span data-slot="sidebar-item-label" className={cn("min-w-0 flex-1 truncate", className)} {...props} />
}

export function SidebarItemCount({ className, ...props }: PartProps<"span">) {
  return <span data-slot="sidebar-item-count" className={cn("shrink-0 text-footnote font-medium text-ink-2 tabular-nums", className)} {...props} />
}

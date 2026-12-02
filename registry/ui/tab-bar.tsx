import { Tabs } from "@base-ui/react/tabs"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps, CSSProperties, MouseEvent, ReactNode } from "react"

const movingLeft = "left var(--pb-dur-spring-fast) var(--pb-spring-fast), right var(--pb-dur-spring-slow) var(--pb-spring-slow)"
const movingRight = "left var(--pb-dur-spring-slow) var(--pb-spring-slow), right var(--pb-dur-spring-fast) var(--pb-spring-fast)"
const reducedMotion = "left var(--pb-dur-base) var(--pb-ease-out), right var(--pb-dur-base) var(--pb-ease-out)"

export type TabBarRootProps = Omit<ComponentProps<typeof Tabs.Root>, "className"> & {
  className?: string
}

export function TabBarRoot({ className, ...props }: TabBarRootProps) {
  return <Tabs.Root data-slot="tab-bar" className={cn("flex min-h-0 flex-col bg-bg", className)} {...props} />
}

export type TabBarContentProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string
}

export function TabBarContent({ className, ...props }: TabBarContentProps) {
  return (
    <div
      data-slot="tab-bar-content"
      className={cn("relative grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden", className)}
      {...props}
    />
  )
}

export type TabBarPanelProps = Omit<ComponentProps<typeof Tabs.Panel>, "className"> & {
  className?: string
}

export function TabBarPanel({ className, ...props }: TabBarPanelProps) {
  return (
    <Tabs.Panel
      data-slot="tab-bar-panel"
      className={cn(
        "col-start-1 row-start-1 flex min-h-0 flex-col overflow-hidden outline-none",
        "transition-[opacity,filter,translate,scale] duration-spring ease-spring",
        "delay-100 data-ending-style:delay-0 data-ending-style:duration-[160ms] data-ending-style:ease-in",
        "data-starting-style:translate-y-1.5 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-starting-style:blur-[8px]",
        "data-ending-style:-translate-y-1 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:blur-[8px]",
        "motion-reduce:data-starting-style:translate-y-0 motion-reduce:data-starting-style:scale-100 motion-reduce:data-starting-style:blur-none",
        "motion-reduce:data-ending-style:translate-y-0 motion-reduce:data-ending-style:scale-100 motion-reduce:data-ending-style:blur-none",
        "data-ending-style:pointer-events-none",
        className,
      )}
      {...props}
    />
  )
}

export type TabBarListProps = Omit<ComponentProps<typeof Tabs.List>, "className"> & {
  className?: string
}

export function TabBarList({ activateOnFocus = true, className, children, ...props }: TabBarListProps) {
  return (
    <Tabs.List
      data-slot="tab-bar-list"
      activateOnFocus={activateOnFocus}
      className={cn(
        "relative isolate flex shrink-0 bg-surface px-2 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] shadow-[inset_0_1px_0_var(--pb-line)]",
        className,
      )}
      {...props}
    >
      <Tabs.Indicator
        data-slot="tab-bar-indicator"
        className={cn(
          "pointer-events-none absolute top-1.5 left-(--active-tab-left) h-[50px] right-(--active-tab-right) -z-10 rounded-full bg-bg",
          "data-[activation-direction=left]:[transition:var(--moving-left)] data-[activation-direction=right]:[transition:var(--moving-right)]",
          "motion-reduce:data-[activation-direction]:[transition:var(--reduced-motion)]",
        )}
        style={{ "--moving-left": movingLeft, "--moving-right": movingRight, "--reduced-motion": reducedMotion } as CSSProperties}
      />
      {children}
    </Tabs.List>
  )
}

export type TabBarItemProps = Omit<ComponentProps<typeof Tabs.Tab>, "className" | "children"> & {
  icon: ReactNode
  activeIcon?: ReactNode
  children: ReactNode
  onReselect?: () => void
  className?: string
}

export function TabBarItem({ icon, activeIcon, children, onReselect, onClick, className, ...props }: TabBarItemProps) {
  function handleClick(event: MouseEvent<HTMLElement>) {
    onClick?.(event as never)
    if (event.currentTarget.hasAttribute("data-active")) onReselect?.()
  }

  const iconClasses = "col-start-1 row-start-1 inline-flex items-center justify-center [&_svg]:size-6"
  const swapClasses = "transition-[opacity,filter] duration-base ease-out"

  return (
    <Tabs.Tab
      data-slot="tab-bar-item"
      onClick={handleClick}
      className={cn(
        "group/tab flex h-[50px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full text-caption font-medium whitespace-nowrap text-ink-2 select-none [-webkit-tap-highlight-color:transparent]",
        "transition-colors duration-base ease-out hover:not-data-active:not-data-disabled:text-ink focus-visible:outline-offset-0",
        "data-active:text-ink data-disabled:cursor-default data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="grid size-6">
        <span
          data-slot="tab-bar-icon"
          className={cn(
            iconClasses,
            activeIcon
              ? cn(swapClasses, "group-data-active/tab:opacity-0 motion-safe:group-data-active/tab:blur-[3px]")
              : "[&_svg]:fill-transparent [&_svg]:transition-[fill] [&_svg]:duration-base [&_svg]:ease-out group-data-active/tab:[&_svg]:fill-current",
          )}
        >
          {icon}
        </span>
        {activeIcon && (
          <span
            data-slot="tab-bar-active-icon"
            className={cn(iconClasses, swapClasses, "opacity-0 motion-safe:blur-[3px] group-data-active/tab:opacity-100 group-data-active/tab:blur-none")}
          >
            {activeIcon}
          </span>
        )}
      </span>
      <span className="grid max-w-full min-w-0">
        <span className="col-start-1 row-start-1 truncate group-data-active/tab:font-semibold">{children}</span>
        <span aria-hidden="true" className="invisible col-start-1 row-start-1 truncate font-semibold">
          {children}
        </span>
      </span>
    </Tabs.Tab>
  )
}

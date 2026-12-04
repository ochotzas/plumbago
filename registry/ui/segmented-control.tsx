import { Tabs } from "@base-ui/react/tabs"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from "react"

const movingLeft = "left var(--pb-dur-spring-fast) var(--pb-spring-fast), right var(--pb-dur-spring-slow) var(--pb-spring-slow)"
const movingRight = "left var(--pb-dur-spring-slow) var(--pb-spring-slow), right var(--pb-dur-spring-fast) var(--pb-spring-fast)"
const reducedMotion = "left var(--pb-dur-base) var(--pb-ease-out), right var(--pb-dur-base) var(--pb-ease-out)"

export type SegmentedControlRootProps = Omit<ComponentProps<typeof Tabs.Root>, "className"> & {
  className?: string
}

export function SegmentedControlRoot({ className, ...props }: SegmentedControlRootProps) {
  return <Tabs.Root data-slot="segmented-control" className={cn("flex flex-col gap-4", className)} {...props} />
}

export type SegmentedControlListProps = Omit<ComponentProps<typeof Tabs.List>, "className"> & {
  className?: string
}

export function SegmentedControlList({ activateOnFocus = true, className, children, ...props }: SegmentedControlListProps) {
  return (
    <Tabs.List
      data-slot="segmented-control-list"
      activateOnFocus={activateOnFocus}
      className={cn("relative isolate inline-grid max-w-full auto-cols-[minmax(0,1fr)] grid-flow-col rounded-full bg-track p-1", className)}
      {...props}
    >
      <Tabs.Indicator
        data-slot="segmented-control-indicator"
        className={cn(
          "pointer-events-none absolute top-(--active-tab-top) h-(--active-tab-height) left-(--active-tab-left) right-(--active-tab-right) -z-10 rounded-full bg-surface shadow-[0_1px_3px_rgba(0,0,0,0.08)]",
          "data-[activation-direction=left]:[transition:var(--moving-left)] data-[activation-direction=right]:[transition:var(--moving-right)]",
          "motion-reduce:data-[activation-direction]:[transition:var(--reduced-motion)]",
        )}
        style={{ "--moving-left": movingLeft, "--moving-right": movingRight, "--reduced-motion": reducedMotion } as CSSProperties}
      />
      {children}
    </Tabs.List>
  )
}

export type SegmentedControlItemProps = Omit<ComponentProps<typeof Tabs.Tab>, "className"> & {
  className?: string
}

export function SegmentedControlItem({ className, children, ...props }: SegmentedControlItemProps) {
  return (
    <Tabs.Tab
      data-slot="segmented-control-item"
      className={cn(
        "group/segment relative flex h-9 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] min-w-0 cursor-pointer items-center justify-center rounded-full px-3 text-[15px] font-medium whitespace-nowrap text-ink-2 select-none [-webkit-tap-highlight-color:transparent]",
        "transition-colors duration-base ease-out hover:not-data-active:not-data-disabled:text-ink",
        "data-active:text-ink data-disabled:cursor-default data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="grid min-w-0">
        <span className="col-start-1 row-start-1 truncate group-data-active/segment:font-semibold">{children}</span>
        <span aria-hidden="true" className="invisible col-start-1 row-start-1 truncate font-semibold">
          {children}
        </span>
      </span>
    </Tabs.Tab>
  )
}

export type SegmentedControlPanelsProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string
}

const panelSwapWindow = 700

export function SegmentedControlPanels({ className, ...props }: SegmentedControlPanelsProps) {
  const inner = useRef<HTMLDivElement | null>(null)
  const [height, setHeight] = useState<number | null>(null)
  const [swapping, setSwapping] = useState(false)

  useLayoutEffect(() => {
    const element = inner.current
    if (!element) return
    let swapTimer: ReturnType<typeof setTimeout> | undefined
    const observer = new ResizeObserver(() => {
      if (element.querySelector(":scope > [data-starting-style], :scope > [data-ending-style]")) {
        setSwapping(true)
        clearTimeout(swapTimer)
        swapTimer = setTimeout(() => setSwapping(false), panelSwapWindow)
      }
      setHeight(element.offsetHeight)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      clearTimeout(swapTimer)
    }
  }, [])

  return (
    <div
      data-slot="segmented-control-panels"
      className={cn(swapping && "transition-[height] duration-spring ease-spring motion-reduce:transition-none")}
      style={height === null ? undefined : { height }}
    >
      <div ref={inner} className={cn("relative grid grid-cols-[minmax(0,1fr)]", className)} {...props} />
    </div>
  )
}

export type SegmentedControlPanelProps = Omit<ComponentProps<typeof Tabs.Panel>, "className"> & {
  className?: string
}

export function SegmentedControlPanel({ className, ...props }: SegmentedControlPanelProps) {
  return (
    <Tabs.Panel
      data-slot="segmented-control-panel"
      className={cn(
        "col-start-1 row-start-1 outline-none",
        "transition-[opacity,filter,translate,scale] delay-[120ms] duration-spring ease-spring",
        "data-starting-style:opacity-0 motion-safe:data-starting-style:translate-y-1.5 motion-safe:data-starting-style:scale-98 motion-safe:data-starting-style:blur-[8px]",
        "data-ending-style:pointer-events-none data-ending-style:absolute data-ending-style:inset-x-0 data-ending-style:top-0 data-ending-style:opacity-0 data-ending-style:delay-0 data-ending-style:duration-[160ms] data-ending-style:ease-in",
        "motion-safe:data-ending-style:-translate-y-1 motion-safe:data-ending-style:scale-98 motion-safe:data-ending-style:blur-[8px]",
        className,
      )}
      {...props}
    />
  )
}

export type SegmentedControlProps = Omit<SegmentedControlRootProps, "children"> & {
  children: ReactNode
  "aria-label"?: string
}

export function SegmentedControl({ children, className, "aria-label": label, ...props }: SegmentedControlProps) {
  return (
    <Tabs.Root data-slot="segmented-control" className="contents" {...props}>
      <SegmentedControlList aria-label={label} className={className}>
        {children}
      </SegmentedControlList>
    </Tabs.Root>
  )
}

import { ScrollArea } from "@base-ui/react/scroll-area"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, type Ref, useCallback, useEffect, useRef } from "react"

type Edge = "top" | "bottom" | "left" | "right"

const edgeClasses: Record<Edge, string> = {
  top: "inset-x-0 top-0 h-(--pb-fade-size) bg-[linear-gradient(var(--fade-bg),transparent)] before:[mask-image:linear-gradient(#000_25%,transparent)] group-data-overflow-y-start/fade:opacity-100",
  bottom:
    "inset-x-0 bottom-0 h-(--pb-fade-size) bg-[linear-gradient(transparent,var(--fade-bg))] before:[mask-image:linear-gradient(transparent,#000_75%)] group-data-overflow-y-end/fade:opacity-100",
  left: "inset-y-0 left-0 w-(--pb-fade-size) bg-[linear-gradient(to_right,var(--fade-bg),transparent)] before:[mask-image:linear-gradient(to_right,#000_25%,transparent)] group-data-overflow-x-start/fade:opacity-100",
  right:
    "inset-y-0 right-0 w-(--pb-fade-size) bg-[linear-gradient(to_left,var(--fade-bg),transparent)] before:[mask-image:linear-gradient(to_left,#000_25%,transparent)] group-data-overflow-x-end/fade:opacity-100",
}

function FadeEdge({ edge }: { edge: Edge }) {
  return (
    <div
      data-slot="scroll-fade-edge"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-2 opacity-0 transition-opacity duration-base ease-out",
        "before:absolute before:inset-0 before:backdrop-blur-(--pb-fade-blur) before:content-[''] before:[-webkit-backdrop-filter:blur(var(--pb-fade-blur))]",
        "[@media(prefers-reduced-transparency:reduce)]:before:hidden",
        edgeClasses[edge],
      )}
    />
  )
}

function FadeScrollbar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <ScrollArea.Scrollbar
      data-slot="scroll-fade-scrollbar"
      orientation={orientation}
      className={cn(
        "pointer-events-none z-3 flex p-0.5 opacity-0 transition-opacity duration-base ease-out",
        "data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-fast",
        orientation === "vertical" ? "w-2 justify-center" : "h-2 flex-col justify-center",
      )}
    >
      <ScrollArea.Thumb data-slot="scroll-fade-thumb" className={cn("rounded-full bg-ink-3", orientation === "vertical" ? "w-[3px]" : "h-[3px]")} />
    </ScrollArea.Scrollbar>
  )
}

function useWheelSideways(enabled: boolean) {
  const viewport = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const element = viewport.current
    if (!enabled || !element) return
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      const room = element.scrollWidth - element.clientWidth
      if (room <= 0) return
      const atStart = element.scrollLeft <= 0 && event.deltaY < 0
      const atEnd = element.scrollLeft >= room - 1 && event.deltaY > 0
      if (atStart || atEnd) return
      event.preventDefault()
      element.scrollLeft += event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 16 : event.deltaY
    }
    element.addEventListener("wheel", onWheel, { passive: false })
    return () => element.removeEventListener("wheel", onWheel)
  }, [enabled])
  return viewport
}

export type ScrollFadeProps = Omit<ComponentProps<typeof ScrollArea.Root>, "className"> & {
  className?: string
  orientation?: "vertical" | "horizontal" | "both"
  scrollbar?: boolean
  viewportClassName?: string
  viewportRef?: Ref<HTMLDivElement>
}

export function ScrollFade({ orientation = "vertical", scrollbar = true, className, viewportClassName, viewportRef, children, ...props }: ScrollFadeProps) {
  const vertical = orientation !== "horizontal"
  const horizontal = orientation !== "vertical"
  const sideways = useWheelSideways(orientation === "horizontal")
  const setViewport = useCallback(
    (node: HTMLDivElement | null) => {
      sideways.current = node
      if (typeof viewportRef === "function") viewportRef(node)
      else if (viewportRef) viewportRef.current = node
    },
    [sideways, viewportRef],
  )

  return (
    <ScrollArea.Root
      data-slot="scroll-fade"
      className={cn(
        "group/fade relative min-h-0 [--fade-bg:var(--pb-bg)] in-[.on-surface]:[--fade-bg:var(--pb-surface)]",
        "after:pointer-events-none after:absolute after:inset-0 after:z-4 after:rounded-[inherit] after:content-[''] has-[[data-slot=scroll-fade-viewport]:focus-visible]:after:inset-ring-2 has-[[data-slot=scroll-fade-viewport]:focus-visible]:after:inset-ring-accent",
        className,
      )}
      {...props}
    >
      <ScrollArea.Viewport
        ref={setViewport}
        data-slot="scroll-fade-viewport"
        className={cn(
          "size-full rounded-[inherit] outline-none focus-visible:outline-none",
          orientation === "both" ? "overscroll-contain" : horizontal ? "overscroll-x-contain" : "overscroll-y-contain",
          viewportClassName,
        )}
      >
        <ScrollArea.Content className={horizontal ? "w-max min-w-full" : undefined}>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {vertical && (
        <>
          <FadeEdge edge="top" />
          <FadeEdge edge="bottom" />
        </>
      )}
      {horizontal && (
        <>
          <FadeEdge edge="left" />
          <FadeEdge edge="right" />
        </>
      )}
      {scrollbar && vertical && <FadeScrollbar orientation="vertical" />}
      {scrollbar && horizontal && <FadeScrollbar orientation="horizontal" />}
      {scrollbar && orientation === "both" && <ScrollArea.Corner />}
    </ScrollArea.Root>
  )
}

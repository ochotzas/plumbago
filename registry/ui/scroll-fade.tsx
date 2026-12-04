import { ScrollArea } from "@base-ui/react/scroll-area"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, type Ref, useCallback, useEffect, useRef } from "react"

type Edge = "top" | "bottom" | "left" | "right"

const edgeClasses: Record<Edge, string> = {
  top: "inset-x-0 top-0 h-(--pb-fade-size) bg-[linear-gradient(var(--fade-bg),transparent)] group-data-overflow-y-start/fade:opacity-100",
  bottom: "inset-x-0 bottom-0 h-(--pb-fade-size) bg-[linear-gradient(transparent,var(--fade-bg))] group-data-overflow-y-end/fade:opacity-100",
  left: "inset-y-0 left-0 w-(--pb-fade-size) bg-[linear-gradient(to_right,var(--fade-bg),transparent)] group-data-overflow-x-start/fade:opacity-100",
  right: "inset-y-0 right-0 w-(--pb-fade-size) bg-[linear-gradient(to_left,var(--fade-bg),transparent)] group-data-overflow-x-end/fade:opacity-100",
}

const layerAnchors: Record<Edge, string> = {
  top: "inset-x-0 top-0",
  bottom: "inset-x-0 bottom-0",
  left: "inset-y-0 left-0",
  right: "inset-y-0 right-0",
}

const blurLayers = [
  { reach: "70%", share: 12 },
  { reach: "55%", share: 6 },
  { reach: "40%", share: 3 },
  { reach: "25%", share: 1.5 },
]

function FadeEdge({ edge }: { edge: Edge }) {
  const along = edge === "top" || edge === "bottom" ? "height" : "width"
  return (
    <div
      data-slot="scroll-fade-edge"
      aria-hidden="true"
      className={cn("pointer-events-none absolute z-2 opacity-0 transition-opacity duration-base ease-out", edgeClasses[edge])}
    >
      {blurLayers.map((layer) => (
        <span
          key={layer.reach}
          className={cn("absolute [@media(prefers-reduced-transparency:reduce)]:hidden", layerAnchors[edge])}
          style={{
            [along]: layer.reach,
            backdropFilter: `blur(calc(var(--pb-fade-blur) / ${layer.share}))`,
            WebkitBackdropFilter: `blur(calc(var(--pb-fade-blur) / ${layer.share}))`,
          }}
        />
      ))}
    </div>
  )
}

function FadeScrollbar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <ScrollArea.Scrollbar
      data-slot="scroll-fade-scrollbar"
      orientation={orientation}
      className={cn(
        "pointer-events-none z-3 flex p-0.5 opacity-0 transition-[opacity,filter] duration-base ease-out motion-safe:blur-[2px]",
        "data-hovering:pointer-events-auto data-hovering:opacity-100 data-hovering:blur-none data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:blur-none data-scrolling:duration-fast",
        orientation === "vertical"
          ? "my-3 w-2 justify-center [mask-image:linear-gradient(to_bottom,transparent,#000_var(--fade-y-start),#000_calc(100%_-_var(--fade-y-end)),transparent)]"
          : "mx-3 h-2 flex-col justify-center [mask-image:linear-gradient(to_right,transparent,#000_var(--fade-x-start),#000_calc(100%_-_var(--fade-x-end)),transparent)]",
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
  sidewaysWheel?: boolean
  viewportClassName?: string
  viewportRef?: Ref<HTMLDivElement>
}

export function ScrollFade({
  orientation = "vertical",
  scrollbar = true,
  sidewaysWheel = orientation === "horizontal",
  className,
  viewportClassName,
  viewportRef,
  children,
  ...props
}: ScrollFadeProps) {
  const vertical = orientation !== "horizontal"
  const horizontal = orientation !== "vertical"
  const sideways = useWheelSideways(sidewaysWheel && orientation === "horizontal")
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
        "[--fade-x-end:0px] [--fade-x-start:0px] [--fade-y-end:0px] [--fade-y-start:0px] data-overflow-x-end:[--fade-x-end:calc(var(--pb-fade-size)_-_12px)] data-overflow-x-start:[--fade-x-start:calc(var(--pb-fade-size)_-_12px)] data-overflow-y-end:[--fade-y-end:calc(var(--pb-fade-size)_-_12px)] data-overflow-y-start:[--fade-y-start:calc(var(--pb-fade-size)_-_12px)]",
        "after:pointer-events-none after:absolute after:inset-0 after:z-4 after:rounded-[inherit] after:[corner-shape:inherit] after:content-[''] has-[[data-slot=scroll-fade-viewport]:focus-visible]:after:inset-ring-2 has-[[data-slot=scroll-fade-viewport]:focus-visible]:after:inset-ring-accent",
        className,
      )}
      {...props}
    >
      <ScrollArea.Viewport
        ref={setViewport}
        data-slot="scroll-fade-viewport"
        className={cn(
          "size-full rounded-[inherit] [corner-shape:inherit] outline-none focus-visible:outline-none",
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

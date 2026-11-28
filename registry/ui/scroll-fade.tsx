import { ScrollArea } from "@base-ui/react/scroll-area"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps, Ref } from "react"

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

export type ScrollFadeProps = Omit<ComponentProps<typeof ScrollArea.Root>, "className"> & {
  className?: string
  orientation?: "vertical" | "horizontal"
  viewportClassName?: string
  viewportRef?: Ref<HTMLDivElement>
}

export function ScrollFade({ orientation = "vertical", className, viewportClassName, viewportRef, children, ...props }: ScrollFadeProps) {
  const horizontal = orientation === "horizontal"
  return (
    <ScrollArea.Root
      data-slot="scroll-fade"
      className={cn("group/fade relative min-h-0 [--fade-bg:var(--pb-bg)] in-[.on-surface]:[--fade-bg:var(--pb-surface)]", className)}
      {...props}
    >
      <ScrollArea.Viewport
        ref={viewportRef}
        data-slot="scroll-fade-viewport"
        className={cn(
          "size-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
          horizontal ? "overscroll-x-contain" : "overscroll-y-contain",
          viewportClassName,
        )}
      >
        <ScrollArea.Content className={horizontal ? "w-max min-w-full" : undefined}>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {horizontal ? (
        <>
          <FadeEdge edge="left" />
          <FadeEdge edge="right" />
        </>
      ) : (
        <>
          <FadeEdge edge="top" />
          <FadeEdge edge="bottom" />
        </>
      )}
    </ScrollArea.Root>
  )
}

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

export type IslandProps = PartProps<"div"> & {
  variant?: "content" | "list"
}

export function Island({ variant = "content", className, ...props }: IslandProps) {
  return (
    <div data-slot="island" className={cn("on-surface rounded-lg bg-surface", variant === "list" ? "overflow-hidden" : "p-island-pad", className)} {...props} />
  )
}

export function IslandLabel({ className, ...props }: PartProps<"div">) {
  return <div data-slot="island-label" className={cn("mb-2 ml-1 text-caption font-semibold text-ink-2", className)} {...props} />
}

export function IslandFooter({ className, ...props }: PartProps<"p">) {
  return <p data-slot="island-footer" className={cn("mt-2 px-4 text-footnote text-ink-2", className)} {...props} />
}

export type ListRowProps = Omit<useRender.ComponentProps<"div">, "className"> & {
  done?: boolean
  className?: string
}

export function ListRow({ render, done, className, ...props }: ListRowProps) {
  const dataAttributes = { "data-slot": "list-row", "data-done": done ? "" : undefined }
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        ...dataAttributes,
        className: cn(
          "group/row relative flex min-h-row-min w-full items-center gap-3 px-4 py-row-py text-left text-body text-ink",
          "transition-colors duration-fast ease-out [&:is(a,button,label,[data-interactive])]:hover:bg-press [&:is(a,button,label,[data-interactive])]:active:bg-line [-webkit-tap-highlight-color:transparent]",
          "[&:is(a,button,label)]:cursor-pointer [&:is(label):has([data-disabled])]:cursor-default [&:is(label):has([data-disabled])]:hover:bg-transparent [&:is(label):has([data-disabled])]:active:bg-transparent",
          "focus-visible:-outline-offset-2 focus-visible:rounded-md first:focus-visible:rounded-t-lg last:focus-visible:rounded-b-lg",
          "[:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:absolute [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:inset-x-0 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:top-0 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:ml-4 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:h-px",
          "[:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:bg-line [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:transition-opacity [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:duration-fast",
          "[:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&:is(a,button,label,[data-interactive])]:hover:before:opacity-0 [&:is(a,button,label,[data-interactive]):hover+:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])]:before:opacity-0",
          className,
        ),
      },
      props,
    ),
  })
}

export function ListRowIcon({ className, ...props }: PartProps<"span">) {
  return <span data-slot="list-row-icon" className={cn("grid size-6 shrink-0 place-items-center text-ink-2 [&_svg]:size-6", className)} {...props} />
}

export function ListRowThumb({ className, ...props }: PartProps<"span">) {
  return (
    <span
      data-slot="list-row-thumb"
      className={cn(
        "grid size-9 shrink-0 place-items-center overflow-hidden rounded-sm bg-track text-ink-2 [&_svg]:size-5 [&_img]:size-full [&_img]:object-cover",
        className,
      )}
      {...props}
    />
  )
}

export function ListRowText({ className, ...props }: PartProps<"span">) {
  return <span data-slot="list-row-text" className={cn("min-w-0 flex-1", className)} {...props} />
}

export function ListRowTitle({ className, ...props }: PartProps<"span">) {
  return (
    <span
      data-slot="list-row-title"
      className={cn(
        "block text-body/[22px] font-medium transition-colors duration-base group-data-done/row:text-ink-3 in-[label:has([data-disabled])]:text-ink-3",
        className,
      )}
      {...props}
    />
  )
}

export function ListRowSubtitle({ className, ...props }: PartProps<"span">) {
  return <span data-slot="list-row-subtitle" className={cn("block text-footnote font-medium text-ink-2", className)} {...props} />
}

export function ListRowValue({ className, ...props }: PartProps<"span">) {
  return (
    <span
      data-slot="list-row-value"
      className={cn("flex shrink-0 items-center gap-1 text-footnote font-medium text-ink-2 tabular-nums", className)}
      {...props}
    />
  )
}

export function ListRowChevron({ className, ...props }: PartProps<"svg">) {
  return (
    <svg
      data-slot="list-row-chevron"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 shrink-0 fill-none stroke-ink-3", className)}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  )
}

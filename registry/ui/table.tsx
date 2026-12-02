import { cn } from "@plumbago/lib/cn"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import type { ComponentProps, KeyboardEvent } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements> = Omit<ComponentProps<T>, "className"> & { className?: string }

type CellAlignment = {
  align?: "start" | "end"
  numeric?: boolean
}

function alignmentClasses({ align, numeric }: CellAlignment) {
  return cn(numeric || align === "end" ? "text-right" : "text-left", numeric && "tabular-nums")
}

export type TableProps = PartProps<"table">

export function Table({ className, children, ...props }: TableProps) {
  return (
    <div data-slot="table-island" className={cn("on-surface overflow-hidden rounded-lg bg-surface", className)}>
      <ScrollFade orientation="horizontal" sidewaysWheel={false} className="@container">
        <table data-slot="table" className="w-max min-w-[max(100cqw,22rem)] border-collapse text-body text-ink" {...props}>
          {children}
        </table>
      </ScrollFade>
    </div>
  )
}

export type TableCaptionProps = PartProps<"caption"> & {
  visible?: boolean
}

export function TableCaption({ visible = false, className, ...props }: TableCaptionProps) {
  return <caption data-slot="table-caption" className={cn(visible ? "px-4 pt-4 pb-1 text-left text-headline text-ink" : "sr-only", className)} {...props} />
}

export function TableHeader({ className, ...props }: PartProps<"thead">) {
  return <thead data-slot="table-header" className={cn(className)} {...props} />
}

export function TableBody({ className, ...props }: PartProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn(className)} {...props} />
}

export type TableRowProps = PartProps<"tr"> & {
  onClick?: ComponentProps<"tr">["onClick"]
}

export function TableRow({ onClick, onKeyDown, className, ...props }: TableRowProps) {
  const interactive = onClick !== undefined

  function handleKeyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.target !== event.currentTarget) return
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      event.currentTarget.click()
    }
  }

  return (
    <tr
      data-slot="table-row"
      data-interactive={interactive ? "" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={interactive ? handleKeyDown : onKeyDown}
      className={cn(
        "data-interactive:cursor-pointer data-interactive:transition-colors data-interactive:duration-fast data-interactive:ease-out data-interactive:hover:bg-press data-interactive:active:bg-line",
        "data-interactive:hover:[&>td]:border-t-transparent [[data-interactive]:hover+&]:[&>td]:border-t-transparent",
        "data-interactive:focus-visible:outline-2 data-interactive:focus-visible:-outline-offset-2 data-interactive:focus-visible:outline-ring",
        className,
      )}
      {...props}
    />
  )
}

export type TableHeadProps = Omit<PartProps<"th">, "align"> & CellAlignment

export function TableHead({ align, numeric, scope = "col", className, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      scope={scope}
      className={cn("px-4 pt-3 pb-2 text-caption font-medium whitespace-nowrap text-ink-2", alignmentClasses({ align, numeric }), className)}
      {...props}
    />
  )
}

export type TableCellProps = Omit<PartProps<"td">, "align"> & CellAlignment

export function TableCell({ align, numeric, className, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "border-t border-line px-4 py-3 align-middle transition-[border-color] duration-fast ease-out first:font-medium",
        alignmentClasses({ align, numeric }),
        className,
      )}
      {...props}
    />
  )
}

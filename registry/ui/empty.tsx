import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

export function Empty({ className, ...props }: PartProps<"div">) {
  return <div data-slot="empty" className={cn("mx-auto flex w-full max-w-read flex-col items-center px-4 py-8 text-center", className)} {...props} />
}

export function EmptyIcon({ className, ...props }: PartProps<"div">) {
  return (
    <div
      data-slot="empty-icon"
      aria-hidden="true"
      className={cn("mb-4 grid size-10 place-items-center text-ink-3 [&_svg]:size-10 [&_svg]:fill-none [&_svg]:stroke-current", className)}
      {...props}
    />
  )
}

export function EmptyTitle({ className, ...props }: PartProps<"h3">) {
  return <h3 data-slot="empty-title" className={cn("text-headline font-semibold text-balance text-ink", className)} {...props} />
}

export function EmptyDescription({ className, ...props }: PartProps<"p">) {
  return <p data-slot="empty-description" className={cn("mt-1 text-footnote text-balance text-ink-2", className)} {...props} />
}

export function EmptyActions({ className, ...props }: PartProps<"div">) {
  return <div data-slot="empty-actions" className={cn("mt-5 flex flex-wrap items-center justify-center gap-2", className)} {...props} />
}

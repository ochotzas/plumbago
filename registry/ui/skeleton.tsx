import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type SkeletonProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("animate-skeleton rounded-sm bg-track motion-reduce:animate-none", className)} {...props} />
}

export type SkeletonTextProps = Omit<ComponentProps<"span">, "className"> & {
  className?: string
}

export function SkeletonText({ className, ...props }: SkeletonTextProps) {
  return (
    <span
      data-slot="skeleton-text"
      aria-hidden="true"
      className={cn(
        "relative block h-lh animate-skeleton text-body motion-reduce:animate-none",
        "before:absolute before:inset-x-0 before:inset-y-[0.22lh] before:rounded-full before:bg-track before:content-['']",
        className,
      )}
      {...props}
    />
  )
}

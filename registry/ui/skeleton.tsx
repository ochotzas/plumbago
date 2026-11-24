import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type SkeletonProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("animate-skeleton rounded-sm bg-track", className)} {...props} />
}

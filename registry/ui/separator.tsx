import { Separator as BaseSeparator } from "@base-ui/react/separator"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type SeparatorProps = Omit<ComponentProps<typeof BaseSeparator>, "className"> & {
  inset?: boolean
  className?: string
}

export function Separator({ orientation = "horizontal", inset = false, className, ...props }: SeparatorProps) {
  return (
    <BaseSeparator
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-line data-[orientation=horizontal]:h-px data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        inset ? "data-[orientation=horizontal]:ml-4" : "data-[orientation=horizontal]:w-full",
        className,
      )}
      {...props}
    />
  )
}

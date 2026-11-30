import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { cn } from "@plumbago/lib/cn"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import type { ComponentProps } from "react"

export type ChipProps = Omit<ComponentProps<typeof Toggle>, "className"> & {
  className?: string
}

export function Chip({ className, ...props }: ChipProps) {
  return (
    <Toggle
      data-slot="chip"
      className={cn(
        "relative inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-fill-secondary px-3.5 text-[15px] font-medium whitespace-nowrap text-ink select-none [-webkit-tap-highlight-color:transparent]",
        "transition-control active:not-data-disabled:scale-press active:not-data-disabled:duration-[90ms]",
        "after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-['']",
        "hover:not-data-pressed:bg-[color-mix(in_srgb,var(--pb-fill-secondary),var(--pb-ink)_7%)]",
        "data-pressed:bg-ink data-pressed:text-on-ink",
        "data-disabled:cursor-default data-disabled:opacity-40",
        "[&_svg]:-ml-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-ink-2 [&_svg]:transition-colors [&_svg]:duration-fast data-pressed:[&_svg]:text-on-ink",
        className,
      )}
      {...props}
    />
  )
}

export type ChipGroupProps = Omit<ComponentProps<typeof ToggleGroup>, "className"> & {
  scroll?: boolean
  className?: string
}

export function ChipGroup({ scroll = false, className, ...props }: ChipGroupProps) {
  if (scroll) {
    return (
      <ScrollFade orientation="horizontal" scrollbar={false} className="-my-2">
        <ToggleGroup data-slot="chip-group" className={cn("flex items-center gap-2 px-0.5 py-2", className)} {...props} />
      </ScrollFade>
    )
  }
  return (
    <ToggleGroup
      data-slot="chip-group"
      className={cn(
        "-my-2 flex items-center gap-2 overflow-x-auto py-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden",
        className,
      )}
      {...props}
    />
  )
}

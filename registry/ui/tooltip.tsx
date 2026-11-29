import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type TooltipProviderProps = ComponentProps<typeof BaseTooltip.Provider>

export function TooltipProvider({ delay = 500, ...props }: TooltipProviderProps) {
  return <BaseTooltip.Provider delay={delay} {...props} />
}

export const Tooltip = BaseTooltip.Root

export type TooltipTriggerProps = ComponentProps<typeof BaseTooltip.Trigger>

export function TooltipTrigger(props: TooltipTriggerProps) {
  return <BaseTooltip.Trigger data-slot="tooltip-trigger" {...props} />
}

export type TooltipContentProps = Omit<ComponentProps<typeof BaseTooltip.Popup>, "className"> & {
  side?: BaseTooltip.Positioner.Props["side"]
  align?: BaseTooltip.Positioner.Props["align"]
  sideOffset?: number
  className?: string
}

export function TooltipContent({ side = "top", align = "center", sideOffset = 8, className, ...props }: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner data-slot="tooltip-positioner" side={side} align={align} sideOffset={sideOffset} collisionPadding={8} className="z-50">
        <BaseTooltip.Popup
          data-slot="tooltip"
          className={cn(
            "max-w-[min(280px,var(--available-width))] rounded-sm bg-ink px-2.5 py-1.5 text-footnote font-medium text-on-ink",
            "transition-[opacity,filter,scale] duration-fast ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-96 motion-safe:data-starting-style:blur-[4px] motion-safe:data-ending-style:blur-[4px] data-instant:transition-none",
            className,
          )}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}

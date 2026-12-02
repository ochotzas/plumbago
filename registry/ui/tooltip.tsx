import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, createContext, type ReactNode, useContext, useState } from "react"

export type TooltipProviderProps = ComponentProps<typeof BaseTooltip.Provider>

export function TooltipProvider({ delay = 500, ...props }: TooltipProviderProps) {
  return <BaseTooltip.Provider delay={delay} {...props} />
}

export const Tooltip = BaseTooltip.Root

type TooltipHandle = ReturnType<typeof BaseTooltip.createHandle<ReactNode>>

const TooltipGroupContext = createContext<TooltipHandle | null>(null)

export type TooltipTriggerProps = ComponentProps<typeof BaseTooltip.Trigger> & {
  label?: ReactNode
}

export function TooltipTrigger({ label, ...props }: TooltipTriggerProps) {
  const handle = useContext(TooltipGroupContext)
  if (handle) return <BaseTooltip.Trigger data-slot="tooltip-trigger" handle={handle} payload={label} {...props} />
  return <BaseTooltip.Trigger data-slot="tooltip-trigger" {...props} />
}

type Placement = {
  side?: BaseTooltip.Positioner.Props["side"]
  align?: BaseTooltip.Positioner.Props["align"]
  sideOffset?: number
}

export type TooltipContentProps = Omit<ComponentProps<typeof BaseTooltip.Popup>, "className"> &
  Placement & {
    className?: string
  }

const swapStyle = cn(
  "[&_[data-current]]:transition-[opacity,filter,translate] [&_[data-previous]]:transition-[opacity,filter,translate]",
  "[&_[data-current]]:duration-spring [&_[data-current]]:ease-spring [&_[data-current]]:delay-75",
  "[&_[data-previous]]:duration-[160ms] [&_[data-previous]]:ease-in",
  "[&_[data-current][data-starting-style]]:opacity-0 motion-safe:[&_[data-current][data-starting-style]]:translate-y-0.5 motion-safe:[&_[data-current][data-starting-style]]:blur-[4px]",
  "[&_[data-previous][data-ending-style]]:opacity-0 motion-safe:[&_[data-previous][data-ending-style]]:-translate-y-0.5 motion-safe:[&_[data-previous][data-ending-style]]:blur-[4px]",
  "[&_[data-previous]]:absolute [&_[data-previous]]:inset-x-0 [&_[data-previous]]:top-0 [&_[data-previous]]:px-2.5 [&_[data-previous]]:py-1.5",
  "[[data-instant]_&_[data-current]]:transition-none [[data-instant]_&_[data-previous]]:transition-none",
)

export function TooltipContent({ side = "top", align = "center", sideOffset = 8, className, children, ...props }: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        data-slot="tooltip-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-spring ease-spring data-instant:transition-none motion-reduce:transition-none"
      >
        <BaseTooltip.Popup
          data-slot="tooltip"
          className={cn(
            "h-(--popup-height,auto) w-(--popup-width,auto) max-w-[min(280px,var(--available-width))] origin-(--transform-origin) overflow-clip rounded-sm bg-ink text-footnote font-medium text-on-ink",
            "transition-[width,height,opacity,filter,scale] duration-spring ease-spring data-instant:transition-none",
            "data-starting-style:opacity-0 motion-safe:data-starting-style:scale-96 motion-safe:data-starting-style:blur-[4px]",
            "data-ending-style:opacity-0 data-ending-style:duration-base data-ending-style:ease-in motion-safe:data-ending-style:scale-96 motion-safe:data-ending-style:blur-[4px]",
            className,
          )}
          {...props}
        >
          <BaseTooltip.Viewport data-slot="tooltip-viewport" className={cn("relative px-2.5 py-1.5", swapStyle)}>
            {children}
          </BaseTooltip.Viewport>
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}

export type TooltipGroupProps = Placement & {
  children: ReactNode
}

export function TooltipGroup({ side, align, sideOffset, children }: TooltipGroupProps) {
  const [handle] = useState(() => BaseTooltip.createHandle<ReactNode>())

  return (
    <TooltipGroupContext value={handle}>
      {children}
      <BaseTooltip.Root handle={handle}>
        {({ payload }) => (
          <TooltipContent side={side} align={align} sideOffset={sideOffset}>
            {payload}
          </TooltipContent>
        )}
      </BaseTooltip.Root>
    </TooltipGroupContext>
  )
}

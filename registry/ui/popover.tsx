import { Popover as BasePopover } from "@base-ui/react/popover"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export const Popover = BasePopover.Root

export type PopoverTriggerProps = ComponentProps<typeof BasePopover.Trigger>

export function PopoverTrigger(props: PopoverTriggerProps) {
  return <BasePopover.Trigger data-slot="popover-trigger" {...props} />
}

export type PopoverContentProps = Omit<ComponentProps<typeof BasePopover.Popup>, "className"> & {
  side?: BasePopover.Positioner.Props["side"]
  align?: BasePopover.Positioner.Props["align"]
  sideOffset?: number
  alignOffset?: number
  className?: string
}

export function PopoverContent({ side = "bottom", align = "center", sideOffset = 8, alignOffset = 0, className, ...props }: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        data-slot="popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={8}
        className="z-50 outline-none"
      >
        <BasePopover.Popup
          data-slot="popover"
          className={cn(
            "on-surface flex max-h-(--available-height) w-[min(320px,var(--available-width))] flex-col gap-3 overflow-y-auto overscroll-contain rounded-lg bg-surface p-4 text-ink shadow-float outline-none",
            "origin-(--transform-origin) transition-[opacity,scale,translate,filter] duration-spring ease-spring [&>*]:animate-content-in",
            "data-starting-style:opacity-0 motion-safe:data-starting-style:scale-[0.2] motion-safe:data-starting-style:blur-[12px] motion-safe:data-[side=bottom]:data-starting-style:-translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=top]:data-starting-style:translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=inline-end]:data-starting-style:-translate-x-[calc(var(--anchor-width)/2+10px)] motion-safe:data-[side=inline-start]:data-starting-style:translate-x-[calc(var(--anchor-width)/2+10px)]",
            "data-ending-style:opacity-0 motion-safe:data-ending-style:scale-[0.2] motion-safe:data-ending-style:blur-[12px] motion-safe:data-[side=bottom]:data-ending-style:-translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=top]:data-ending-style:translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=inline-end]:data-ending-style:-translate-x-[calc(var(--anchor-width)/2+10px)] motion-safe:data-[side=inline-start]:data-ending-style:translate-x-[calc(var(--anchor-width)/2+10px)] data-ending-style:duration-base data-ending-style:ease-in",
            className,
          )}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

export type PopoverTitleProps = Omit<ComponentProps<typeof BasePopover.Title>, "className"> & { className?: string }

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return <BasePopover.Title data-slot="popover-title" className={cn("text-headline font-semibold", className)} {...props} />
}

export type PopoverDescriptionProps = Omit<ComponentProps<typeof BasePopover.Description>, "className"> & { className?: string }

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return <BasePopover.Description data-slot="popover-description" className={cn("-mt-2 text-footnote text-ink-2", className)} {...props} />
}

export type PopoverCloseProps = ComponentProps<typeof BasePopover.Close>

export function PopoverClose(props: PopoverCloseProps) {
  return <BasePopover.Close data-slot="popover-close" {...props} />
}

import { Popover as BasePopover } from "@base-ui/react/popover"
import { cn } from "@plumbago/lib/cn"
import { morphColor, morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import type { ComponentProps, CSSProperties } from "react"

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

export function PopoverContent({
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset = 0,
  initialFocus = (openType: string) => openType === "keyboard",
  className,
  ...props
}: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        ref={morphColor}
        data-slot="popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={8}
        className={cn(morphFromTrigger, "z-50 outline-none [--morph-radius-end:var(--pb-radius-lg)]")}
        style={{ "--morph-gap": `${sideOffset}px` } as CSSProperties}
      >
        <BasePopover.Popup
          data-slot="popover"
          initialFocus={initialFocus}
          className={cn(
            "on-surface flex max-h-(--available-height) w-[min(320px,var(--available-width))] flex-col gap-3 overflow-y-auto overscroll-contain rounded-lg p-4 text-ink outline-none",
            morphPanel,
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

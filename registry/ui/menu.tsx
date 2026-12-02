import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu"
import { Menu as BaseMenu } from "@base-ui/react/menu"
import { cn } from "@plumbago/lib/cn"
import { morphColor, morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import { type ComponentProps, createContext, type ReactNode, useContext, useState } from "react"

const panelLayout =
  "flex max-h-(--available-height) w-max max-w-[min(280px,var(--available-width))] min-w-[200px] flex-col overflow-y-auto overscroll-contain rounded-md p-1.5 text-ink outline-none"

const floatingPanel = cn(
  panelLayout,
  "bg-(--pb-popup-fill) backdrop-blur-(--pb-popup-blur) [@media(prefers-reduced-transparency:reduce)]:bg-surface [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none shadow-float origin-(--transform-origin) transition-[opacity,scale,filter] duration-spring ease-spring [&>*]:animate-content-in",
  "data-starting-style:opacity-0 motion-safe:data-starting-style:scale-90 motion-safe:data-starting-style:blur-[8px]",
  "data-ending-style:opacity-0 motion-safe:data-ending-style:scale-90 motion-safe:data-ending-style:blur-[8px] data-ending-style:duration-base data-ending-style:ease-in",
)

const item = cn(
  "flex min-h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-sm px-2.5 text-body text-ink outline-none select-none",
  "transition-colors duration-fast ease-out data-highlighted:bg-press data-popup-open:bg-press",
  "data-disabled:cursor-default data-disabled:text-ink-3 data-disabled:[&_[data-slot=menu-item-icon]]:text-ink-3",
)

export const Menu = BaseMenu.Root

export type MenuTriggerProps = ComponentProps<typeof BaseMenu.Trigger>

export function MenuTrigger(props: MenuTriggerProps) {
  return <BaseMenu.Trigger data-slot="menu-trigger" {...props} />
}

type OffsetData = {
  side: string
  align: string
  anchor: { width: number; height: number }
  positioner: { width: number; height: number }
}

type Placement = {
  side?: BaseMenu.Positioner.Props["side"]
  align?: BaseMenu.Positioner.Props["align"]
  sideOffset?: number | ((data: OffsetData) => number)
  alignOffset?: number
}

export type MenuContentProps = Omit<ComponentProps<typeof BaseMenu.Popup>, "className"> &
  Placement & {
    className?: string
  }

const overTrigger = (data: OffsetData) => (data.side === "top" || data.side === "bottom" ? -data.anchor.height : 6)

export function MenuContent({ side = "bottom", align = "start", sideOffset = overTrigger, alignOffset = 0, className, ...props }: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        ref={morphColor}
        data-slot="menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={8}
        className={cn(morphFromTrigger, "z-50 outline-none [--morph-gap:calc(-1_*_var(--anchor-height))]")}
      >
        <BaseMenu.Popup
          data-slot="menu-content"
          className={cn(panelLayout, morphPanel, "has-data-popup-open:opacity-50 motion-safe:has-data-popup-open:blur-[3px]", className)}
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

type ItemContentProps = {
  icon?: ReactNode
  subtitle?: ReactNode
  trailing?: ReactNode
  children?: ReactNode
}

function ItemContent({ icon, subtitle, trailing, children }: ItemContentProps) {
  return (
    <>
      {icon && (
        <span data-slot="menu-item-icon" className="flex shrink-0 text-ink-2 [&_svg]:size-5">
          {icon}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn("truncate", subtitle && "text-body/5")}>{children}</span>
        {subtitle && <span className="truncate text-footnote/4 font-medium text-ink-2">{subtitle}</span>}
      </span>
      {trailing}
    </>
  )
}

function Shortcut({ children }: { children?: string }) {
  if (!children) return null
  return (
    <kbd data-slot="menu-item-shortcut" className="ml-3 shrink-0 font-sans text-footnote tracking-[0.08em] text-ink-3 tabular-nums">
      {children}
    </kbd>
  )
}

function TrailingValue({ children }: { children?: ReactNode }) {
  if (!children) return null
  return (
    <span data-slot="menu-item-value" className="shrink-0 text-[15px] text-ink-2 tabular-nums">
      {children}
    </span>
  )
}

export type MenuItemProps = Omit<ComponentProps<typeof BaseMenu.Item>, "className" | "children"> & {
  icon?: ReactNode
  subtitle?: ReactNode
  value?: ReactNode
  shortcut?: string
  destructive?: boolean
  children?: ReactNode
  className?: string
}

export function MenuItem({ icon, subtitle, value, shortcut, destructive = false, className, children, ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      className={cn(item, subtitle && "min-h-11 py-1", destructive && "text-danger [&_[data-slot=menu-item-icon]]:text-danger", className)}
      {...props}
    >
      <ItemContent
        icon={icon}
        subtitle={subtitle}
        trailing={
          <>
            <TrailingValue>{value}</TrailingValue>
            <Shortcut>{shortcut}</Shortcut>
          </>
        }
      >
        {children}
      </ItemContent>
    </BaseMenu.Item>
  )
}

export type MenuCheckboxItemProps = Omit<ComponentProps<typeof BaseMenu.CheckboxItem>, "className" | "children"> & {
  icon?: ReactNode
  subtitle?: ReactNode
  children?: ReactNode
  className?: string
}

export function MenuCheckboxItem({ icon, subtitle, className, children, ...props }: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem data-slot="menu-checkbox-item" className={cn(item, subtitle && "min-h-11 py-1", className)} {...props}>
      <ItemContent
        icon={icon}
        subtitle={subtitle}
        trailing={
          <BaseMenu.CheckboxItemIndicator className="flex shrink-0 text-ink">
            <Check />
          </BaseMenu.CheckboxItemIndicator>
        }
      >
        {children}
      </ItemContent>
    </BaseMenu.CheckboxItem>
  )
}

export type MenuRadioGroupProps = Omit<ComponentProps<typeof BaseMenu.RadioGroup>, "className"> & {
  className?: string
}

export function MenuRadioGroup({ className, ...props }: MenuRadioGroupProps) {
  return <BaseMenu.RadioGroup data-slot="menu-radio-group" className={cn("flex flex-col", className)} {...props} />
}

export type MenuRadioItemProps = Omit<ComponentProps<typeof BaseMenu.RadioItem>, "className" | "children"> & {
  icon?: ReactNode
  subtitle?: ReactNode
  children?: ReactNode
  className?: string
}

export function MenuRadioItem({ icon, subtitle, className, children, ...props }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem data-slot="menu-radio-item" className={cn(item, subtitle && "min-h-11 py-1", className)} {...props}>
      <ItemContent
        icon={icon}
        subtitle={subtitle}
        trailing={
          <BaseMenu.RadioItemIndicator className="flex shrink-0 text-ink">
            <Check />
          </BaseMenu.RadioItemIndicator>
        }
      >
        {children}
      </ItemContent>
    </BaseMenu.RadioItem>
  )
}

export type MenuGroupProps = Omit<ComponentProps<typeof BaseMenu.Group>, "className"> & {
  className?: string
}

export function MenuGroup({ className, ...props }: MenuGroupProps) {
  return <BaseMenu.Group data-slot="menu-group" className={cn("flex flex-col", className)} {...props} />
}

export type MenuGroupLabelProps = Omit<ComponentProps<typeof BaseMenu.GroupLabel>, "className"> & {
  className?: string
}

export function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <BaseMenu.GroupLabel
      data-slot="menu-group-label"
      className={cn("px-2.5 pt-2 pb-1 text-caption font-semibold text-ink-2 select-none", className)}
      {...props}
    />
  )
}

export type MenuSeparatorProps = Omit<ComponentProps<typeof BaseMenu.Separator>, "className"> & {
  className?: string
}

export function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return <BaseMenu.Separator data-slot="menu-separator" className={cn("mx-1 my-1.5 h-px shrink-0 bg-line", className)} {...props} />
}

const SubmenuContext = createContext<{ close: () => void }>({ close: () => undefined })

export type MenuSubProps = ComponentProps<typeof BaseMenu.SubmenuRoot>

export function MenuSub({ open, defaultOpen = false, onOpenChange, ...props }: MenuSubProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const isOpen = open ?? uncontrolledOpen
  return (
    <SubmenuContext.Provider value={{ close: () => setUncontrolledOpen(false) }}>
      <BaseMenu.SubmenuRoot
        open={isOpen}
        onOpenChange={(next, details) => {
          setUncontrolledOpen(next)
          onOpenChange?.(next, details)
        }}
        {...props}
      />
    </SubmenuContext.Provider>
  )
}

export type MenuSubTriggerProps = Omit<ComponentProps<typeof BaseMenu.SubmenuTrigger>, "className" | "children"> & {
  icon?: ReactNode
  value?: ReactNode
  children?: ReactNode
  className?: string
}

export function MenuSubTrigger({ icon, value, className, children, ...props }: MenuSubTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger data-slot="menu-sub-trigger" openOnHover={false} className={cn(item, className)} {...props}>
      <ItemContent
        icon={icon}
        trailing={
          <>
            <TrailingValue>{value}</TrailingValue>
            <span className="-mr-1 flex shrink-0 text-ink-3">
              <ChevronRight />
            </span>
          </>
        }
      >
        {children}
      </ItemContent>
    </BaseMenu.SubmenuTrigger>
  )
}

export type MenuSubContentProps = Omit<ComponentProps<typeof BaseMenu.Popup>, "className"> & {
  backLabel?: ReactNode
  className?: string
}

const overSubTrigger = (data: OffsetData) => -(data.anchor.height + 6)

export function MenuSubContent({ backLabel = "Back", className, children, ...props }: MenuSubContentProps) {
  const { close } = useContext(SubmenuContext)
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        ref={morphColor}
        data-slot="menu-sub-positioner"
        side="bottom"
        align="start"
        sideOffset={overSubTrigger}
        alignOffset={-6}
        collisionPadding={8}
        className={cn(
          morphFromTrigger,
          "z-50 outline-none [--morph-gap:calc(-1_*_(var(--anchor-height)_+_6px))] [--morph-align-shift:6px] [--morph-radius-start:var(--pb-radius-sm)] [--morph-shape-start:squircle]",
        )}
      >
        <BaseMenu.Popup
          data-slot="menu-sub-content"
          className={cn(panelLayout, morphPanel, "w-[calc(var(--anchor-width)+12px)] max-w-(--available-width) min-w-0", className)}
          {...props}
        >
          <BaseMenu.Item data-slot="menu-sub-back" closeOnClick={false} onClick={close} className={cn(item, "gap-1.5 font-semibold text-ink-2")}>
            <span className="-ml-1 flex shrink-0">
              <ChevronLeft />
            </span>
            {backLabel}
          </BaseMenu.Item>
          <MenuSeparator />
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

export const ContextMenu = BaseContextMenu.Root

export type ContextMenuTriggerProps = Omit<ComponentProps<typeof BaseContextMenu.Trigger>, "className"> & {
  className?: string
}

export function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps) {
  return <BaseContextMenu.Trigger data-slot="context-menu-trigger" className={cn("[-webkit-touch-callout:none]", className)} {...props} />
}

export type ContextMenuContentProps = Omit<ComponentProps<typeof BaseContextMenu.Popup>, "className"> & {
  className?: string
}

export function ContextMenuContent({ className, ...props }: ContextMenuContentProps) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner data-slot="context-menu-positioner" collisionPadding={8} className="z-50 outline-none">
        <BaseContextMenu.Popup data-slot="context-menu-content" className={cn(floatingPanel, className)} {...props} />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 6l-6 6 6 6" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 6l6 6-6 6" />
    </svg>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3.5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.3l2.3 2.2L9.5 3.5" />
    </svg>
  )
}

import { Select as BaseSelect } from "@base-ui/react/select"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, createContext, type ReactNode, useContext } from "react"

export type SelectVariant = "field" | "popup"

const VariantContext = createContext<SelectVariant>("field")

const popupMotion = cn(
  "origin-(--transform-origin) outline-none transition-[opacity,scale,translate,filter] duration-spring ease-spring [&>*]:animate-content-in",
  "data-starting-style:opacity-0 motion-safe:data-starting-style:scale-[0.2] motion-safe:data-starting-style:blur-[12px] motion-safe:data-[side=bottom]:data-starting-style:-translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=top]:data-starting-style:translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=inline-end]:data-starting-style:-translate-x-[calc(var(--anchor-width)/2+10px)] motion-safe:data-[side=inline-start]:data-starting-style:translate-x-[calc(var(--anchor-width)/2+10px)]",
  "data-ending-style:opacity-0 motion-safe:data-ending-style:scale-[0.2] motion-safe:data-ending-style:blur-[12px] motion-safe:data-[side=bottom]:data-ending-style:-translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=top]:data-ending-style:translate-y-[calc(var(--anchor-height)/2+6px)] motion-safe:data-[side=inline-end]:data-ending-style:-translate-x-[calc(var(--anchor-width)/2+10px)] motion-safe:data-[side=inline-start]:data-ending-style:translate-x-[calc(var(--anchor-width)/2+10px)] data-ending-style:duration-base data-ending-style:ease-in",
)

export type SelectProps<Value, Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<Value, Multiple> & {
  variant?: SelectVariant
}

export function Select<Value, Multiple extends boolean | undefined = false>({ variant = "field", ...props }: SelectProps<Value, Multiple>) {
  return (
    <VariantContext.Provider value={variant}>
      <BaseSelect.Root {...props} />
    </VariantContext.Provider>
  )
}

export type SelectLabelProps = Omit<ComponentProps<typeof BaseSelect.Label>, "className"> & {
  className?: string
}

export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return <BaseSelect.Label data-slot="select-label" className={cn("ml-1 text-footnote font-medium text-ink-2", className)} {...props} />
}

export type SelectTriggerProps = Omit<ComponentProps<typeof BaseSelect.Trigger>, "className" | "children"> & {
  placeholder?: ReactNode
  children?: ComponentProps<typeof BaseSelect.Value>["children"]
  className?: string
}

const triggerStyles: Record<SelectVariant, string> = {
  field: cn(
    "flex h-11 w-full items-center justify-between gap-2 rounded-md bg-fill-field pr-3 pl-4 text-left text-body text-ink",
    "transition-shadow duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent data-popup-open:ring-2 data-popup-open:ring-accent",
    "data-disabled:cursor-default data-disabled:opacity-40",
  ),
  popup: cn(
    "relative inline-flex h-9 items-center gap-1 rounded-full bg-fill-secondary pr-2 pl-3.5 text-[15px] font-medium whitespace-nowrap text-ink",
    "after:absolute after:inset-x-0 after:-inset-y-1",
    "transition-control hover:not-data-disabled:bg-[color-mix(in_srgb,var(--pb-fill-secondary),var(--pb-ink)_7%)]",
    "active:not-data-disabled:scale-press active:not-data-disabled:duration-[90ms] data-disabled:cursor-default data-disabled:opacity-40",
  ),
}

export function SelectTrigger({ placeholder, children, className, ...props }: SelectTriggerProps) {
  const variant = useContext(VariantContext)
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      className={cn("cursor-pointer select-none [-webkit-tap-highlight-color:transparent]", triggerStyles[variant], className)}
      {...props}
    >
      <BaseSelect.Value
        data-slot="select-value"
        placeholder={placeholder}
        className={cn("min-w-0 truncate data-placeholder:text-ink-3", variant === "field" && "flex-1")}
      >
        {children}
      </BaseSelect.Value>
      <BaseSelect.Icon data-slot="select-icon" className={cn("flex shrink-0", variant === "field" ? "text-ink-3" : "text-ink-2")}>
        {variant === "field" ? <ChevronDown /> : <ChevronUpDown />}
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

export type SelectContentProps = Omit<ComponentProps<typeof BaseSelect.Popup>, "className"> & {
  side?: BaseSelect.Positioner.Props["side"]
  align?: BaseSelect.Positioner.Props["align"]
  sideOffset?: number
  className?: string
}

export function SelectContent({ side = "bottom", align, sideOffset = 6, className, children, ...props }: SelectContentProps) {
  const variant = useContext(VariantContext)
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        data-slot="select-positioner"
        alignItemWithTrigger={false}
        side={side}
        align={align ?? (variant === "field" ? "start" : "end")}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="z-50 outline-none"
      >
        <BaseSelect.Popup
          data-slot="select-content"
          className={cn(
            "flex max-h-[min(var(--available-height),22rem)] flex-col overflow-hidden rounded-md bg-surface text-ink shadow-float",
            variant === "field" ? "w-(--anchor-width)" : "w-max min-w-[max(200px,var(--anchor-width))] max-w-[min(280px,var(--available-width))]",
            popupMotion,
            className,
          )}
          {...props}
        >
          <BaseSelect.List className="flex flex-col overflow-y-auto overscroll-contain p-1.5 scroll-py-1.5 outline-none">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

export type SelectItemProps = Omit<ComponentProps<typeof BaseSelect.Item>, "className"> & {
  className?: string
}

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      className={cn(
        "flex h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-sm px-2.5 text-body text-ink outline-none select-none",
        "transition-colors duration-fast ease-out data-highlighted:bg-press data-disabled:cursor-default data-disabled:text-ink-3",
        className,
      )}
      {...props}
    >
      <BaseSelect.ItemText className="min-w-0 flex-1 truncate">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="flex shrink-0 text-ink">
        <Check />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}

export type SelectGroupProps = Omit<ComponentProps<typeof BaseSelect.Group>, "className"> & {
  className?: string
}

export function SelectGroup({ className, ...props }: SelectGroupProps) {
  return <BaseSelect.Group data-slot="select-group" className={cn("flex flex-col", className)} {...props} />
}

export type SelectGroupLabelProps = Omit<ComponentProps<typeof BaseSelect.GroupLabel>, "className"> & {
  className?: string
}

export function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <BaseSelect.GroupLabel
      data-slot="select-group-label"
      className={cn("px-2.5 pt-2 pb-1 text-caption font-semibold text-ink-2 select-none", className)}
      {...props}
    />
  )
}

export type SelectSeparatorProps = Omit<ComponentProps<typeof BaseSelect.Separator>, "className"> & {
  className?: string
}

export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return <BaseSelect.Separator data-slot="select-separator" className={cn("mx-1 my-1.5 h-px shrink-0 bg-line", className)} {...props} />
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9.5l6 6 6-6" />
    </svg>
  )
}

function ChevronUpDown() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 9.5l4-4 4 4M8 14.5l4 4 4-4" />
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

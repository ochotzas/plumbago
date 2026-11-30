import { Select as BaseSelect } from "@base-ui/react/select"
import { BlurSwap } from "@plumbago/lib/blur-swap"
import { cn } from "@plumbago/lib/cn"
import { morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import { ListRow } from "@plumbago/ui/island"
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  type RefObject,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"

export type SelectVariant = "field" | "popup" | "row"

type SelectItems = Record<string, ReactNode> | ReadonlyArray<{ value: unknown; label: ReactNode }>

type SelectContextValue = { variant: SelectVariant; items: SelectItems | undefined; anchor: RefObject<HTMLSpanElement | null> }

const SelectContext = createContext<SelectContextValue>({ variant: "field", items: undefined, anchor: { current: null } })

export type SelectProps<Value, Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<Value, Multiple> & {
  variant?: SelectVariant
}

export function Select<Value, Multiple extends boolean | undefined = false>({ variant = "field", ...props }: SelectProps<Value, Multiple>) {
  const anchor = useRef<HTMLSpanElement | null>(null)
  const items = props.items as SelectItems | undefined
  const context = useMemo(() => ({ variant, items, anchor }), [variant, items])
  return (
    <SelectContext.Provider value={context}>
      <BaseSelect.Root {...props} />
    </SelectContext.Provider>
  )
}

function labelOf(items: SelectItems | undefined, value: unknown): ReactNode {
  if (Array.isArray(value)) return value.map((entry) => labelOf(items, entry)).join(", ")
  if (!items) return value == null ? null : String(value)
  if (Array.isArray(items)) return items.find((item) => item.value === value)?.label ?? null
  return typeof value === "string" ? ((items as Record<string, ReactNode>)[value] ?? null) : null
}

function isEmpty(value: unknown) {
  return value == null || (Array.isArray(value) && value.length === 0)
}

export type SelectLabelProps = Omit<ComponentProps<typeof BaseSelect.Label>, "className"> & {
  className?: string
}

export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return <BaseSelect.Label data-slot="select-label" className={cn("ml-1 text-footnote font-medium text-ink-2", className)} {...props} />
}

export type SelectTriggerProps = Omit<ComponentProps<typeof BaseSelect.Trigger>, "className" | "children"> & {
  placeholder?: ReactNode
  title?: ReactNode
  children?: ComponentProps<typeof BaseSelect.Value>["children"]
  className?: string
}

const triggerStyles: Record<SelectVariant, string> = {
  field: cn(
    "group/trigger flex h-11 w-full items-center justify-between gap-2 rounded-md bg-fill-field pr-3 pl-4 text-left text-body text-ink",
    "transition-shadow duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent data-popup-open:ring-2 data-popup-open:ring-accent",
    "data-disabled:cursor-default data-disabled:opacity-40",
  ),
  popup: cn(
    "relative inline-flex h-9 items-center rounded-full bg-fill-secondary text-[15px] font-medium whitespace-nowrap text-ink",
    "after:absolute after:inset-x-0 after:-inset-y-1",
    "transition-control hover:not-data-disabled:bg-[color-mix(in_srgb,var(--pb-fill-secondary),var(--pb-ink)_7%)]",
    "active:not-data-disabled:scale-press active:not-data-disabled:duration-[90ms] data-disabled:cursor-default data-disabled:opacity-40",
  ),
  row: "data-popup-open:bg-press data-disabled:cursor-default data-disabled:opacity-40",
}

export function SelectTrigger({ placeholder, title, children, className, ...props }: SelectTriggerProps) {
  const { variant, items, anchor } = useContext(SelectContext)
  const titleId = useId()
  const renderValue = (value: unknown) => {
    if (isEmpty(value) && children === undefined) {
      return typeof placeholder === "string" ? <BlurSwap text={placeholder} /> : placeholder
    }
    const content = typeof children === "function" ? children(value) : (children ?? labelOf(items, value))
    return typeof content === "string" ? <BlurSwap text={content} /> : content
  }
  const value = (
    <BaseSelect.Value
      data-slot="select-value"
      placeholder={placeholder}
      className={cn("min-w-0 truncate data-placeholder:text-ink-3", variant === "field" && "flex-1", variant === "row" && "text-ink-2")}
    >
      {renderValue}
    </BaseSelect.Value>
  )

  if (variant === "row") {
    return (
      <BaseSelect.Trigger
        render={<ListRow render={<button type="button" />} />}
        aria-labelledby={titleId}
        className={cn("cursor-pointer select-none [-webkit-tap-highlight-color:transparent]", triggerStyles.row, className)}
        {...props}
      >
        <span id={titleId} data-slot="select-title" className="min-w-0 flex-1 truncate text-left">
          {title}
        </span>
        <span ref={anchor} data-slot="select-row-value" className="flex min-w-0 items-center gap-1">
          {value}
          <BaseSelect.Icon data-slot="select-icon" className="flex shrink-0 text-ink-3">
            <ChevronUpDown />
          </BaseSelect.Icon>
        </span>
      </BaseSelect.Trigger>
    )
  }

  if (variant === "popup") {
    return (
      <BaseSelect.Trigger
        data-slot="select-trigger"
        className={cn("cursor-pointer select-none [-webkit-tap-highlight-color:transparent]", triggerStyles.popup, className)}
        {...props}
      >
        <FitWidth>
          {value}
          <BaseSelect.Icon data-slot="select-icon" className="flex shrink-0 text-ink-2">
            <ChevronUpDown />
          </BaseSelect.Icon>
        </FitWidth>
      </BaseSelect.Trigger>
    )
  }

  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      className={cn("cursor-pointer select-none [-webkit-tap-highlight-color:transparent]", triggerStyles.field, className)}
      {...props}
    >
      {value}
      <BaseSelect.Icon
        data-slot="select-icon"
        className="flex shrink-0 text-ink-3 transition-transform duration-spring ease-spring group-data-popup-open/trigger:rotate-180"
      >
        <ChevronDown />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

function FitWidth({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLSpanElement | null>(null)
  const [width, setWidth] = useState<number | null>(null)

  useLayoutEffect(() => {
    const element = inner.current
    if (!element) return
    const observer = new ResizeObserver(() => setWidth(element.offsetWidth))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <span
      data-slot="select-fit"
      className="block overflow-hidden transition-[width] duration-spring ease-spring motion-reduce:transition-none"
      style={width === null ? undefined : { width }}
    >
      <span ref={inner} className="flex w-max items-center gap-1 pr-2 pl-3.5">
        {children}
      </span>
    </span>
  )
}

export type SelectContentProps = Omit<ComponentProps<typeof BaseSelect.Popup>, "className"> & {
  side?: BaseSelect.Positioner.Props["side"]
  align?: BaseSelect.Positioner.Props["align"]
  sideOffset?: number
  className?: string
}

export function SelectContent({ side = "bottom", align, sideOffset = 6, className, children, ...props }: SelectContentProps) {
  const { variant, anchor } = useContext(SelectContext)
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        data-slot="select-positioner"
        alignItemWithTrigger={false}
        anchor={variant === "row" ? anchor : undefined}
        side={side}
        align={align ?? (variant === "field" ? "start" : "end")}
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(
          morphFromTrigger,
          "z-50 outline-none",
          variant === "field" && "[--morph-radius-start:14px]",
          variant === "row" && "[--morph-radius-start:8px]",
        )}
        style={{ "--morph-gap": `${sideOffset}px` } as CSSProperties}
      >
        <BaseSelect.Popup
          data-slot="select-content"
          className={cn(
            "flex max-h-[min(var(--available-height),22rem)] flex-col overflow-hidden rounded-md text-ink outline-none",
            variant === "field" ? "w-(--anchor-width)" : "w-max min-w-[max(200px,var(--anchor-width))] max-w-[min(280px,var(--available-width))]",
            morphPanel,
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

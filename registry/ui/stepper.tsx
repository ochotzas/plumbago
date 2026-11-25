import { NumberField } from "@base-ui/react/number-field"
import { cn } from "@plumbago/lib/cn"
import { CountSlot } from "@plumbago/lib/count-change"
import { type ComponentProps, useState } from "react"

export type StepperProps = Omit<ComponentProps<typeof NumberField.Root>, "className" | "children"> & {
  label: string
  className?: string
}

const buttonStyle = cn(
  "relative inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink select-none [-webkit-tap-highlight-color:transparent]",
  "transition-[scale,background-color,color,opacity] duration-spring ease-spring after:absolute after:-inset-1 after:content-['']",
  "hover:not-data-disabled:bg-press active:not-data-disabled:scale-press active:not-data-disabled:duration-[90ms]",
  "data-disabled:cursor-default data-disabled:text-ink-3 [&_svg]:size-[18px] [&_svg]:shrink-0",
)

export function Stepper({ label, value, defaultValue, onValueChange, format, locale, className, ...props }: StepperProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<number | null>(defaultValue ?? null)
  const current = value !== undefined ? value : uncontrolledValue
  const shown = current === null ? "" : new Intl.NumberFormat(locale, format).format(current)

  return (
    <NumberField.Root
      data-slot="stepper"
      value={value}
      defaultValue={defaultValue}
      format={format}
      locale={locale}
      onValueChange={(next, details) => {
        setUncontrolledValue(next)
        onValueChange?.(next, details)
      }}
      className={cn("inline-flex shrink-0", className)}
      {...props}
    >
      <NumberField.Group
        data-slot="stepper-group"
        className="inline-flex items-center rounded-full bg-fill-secondary p-0.5 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-accent"
      >
        <NumberField.Decrement data-slot="stepper-decrement" aria-label="Decrease" className={buttonStyle}>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round">
            <path d="M5 10h10" />
          </svg>
        </NumberField.Decrement>
        <span data-slot="stepper-value" className="group/value relative inline-grid min-w-8 place-items-center">
          <NumberField.Input
            aria-label={label}
            className="w-full min-w-0 bg-transparent p-0 text-center text-body font-medium text-transparent tabular-nums outline-none focus:text-ink disabled:cursor-default disabled:opacity-40"
            style={{ width: `${Math.max(shown.length, 2)}ch` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center text-body font-medium tabular-nums group-focus-within/value:invisible group-has-disabled/value:opacity-40"
          >
            {current === null ? <span className="text-ink-3">–</span> : <CountSlot text={shown} value={current} />}
          </span>
        </span>
        <NumberField.Increment data-slot="stepper-increment" aria-label="Increase" className={buttonStyle}>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round">
            <path d="M5 10h10M10 5v10" />
          </svg>
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}

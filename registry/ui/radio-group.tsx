import { Radio as BaseRadio } from "@base-ui/react/radio"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type RadioGroupProps = Omit<ComponentProps<typeof BaseRadioGroup>, "className"> & {
  className?: string
}

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <BaseRadioGroup data-slot="radio-group" className={cn("flex flex-col gap-1", className)} {...props} />
}

export type RadioProps = Omit<ComponentProps<typeof BaseRadio.Root>, "className"> & {
  variant?: "dot" | "check"
  className?: string
}

const indicatorMotion =
  "transition-[scale,opacity,filter] duration-spring ease-spring data-starting-style:scale-60 data-starting-style:opacity-0 data-ending-style:scale-60 data-ending-style:opacity-0 data-ending-style:duration-base data-ending-style:ease-in motion-safe:data-starting-style:blur-[2px] motion-safe:data-ending-style:blur-[2px]"

export function Radio({ variant = "dot", className, ...props }: RadioProps) {
  return (
    <BaseRadio.Root
      data-slot="radio"
      data-variant={variant}
      className={cn(
        "relative grid shrink-0 cursor-pointer place-items-center rounded-full ring-[1.5px] ring-ring ring-inset transition-[background-color,box-shadow] duration-base ease-out [-webkit-tap-highlight-color:transparent]",
        variant === "check" ? "size-[22px]" : "size-6",
        "data-checked:bg-ink data-checked:ring-ink data-disabled:cursor-default data-disabled:opacity-40",
        "hover:not-data-checked:not-data-disabled:ring-ink-3 group-hover/row:not-data-checked:not-data-disabled:ring-ink-3",
        "after:absolute after:-inset-2.5 after:content-['']",
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator
        data-slot="radio-indicator"
        className={cn(variant === "check" ? "grid place-items-center text-on-ink" : "size-2.5 rounded-full bg-on-ink", indicatorMotion)}
      >
        {variant === "check" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-[11px] fill-none stroke-current"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m2.25 6.25 2.5 2.5 5-5.5" />
          </svg>
        )}
      </BaseRadio.Indicator>
    </BaseRadio.Root>
  )
}

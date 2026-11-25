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
  className?: string
}

export function Radio({ className, ...props }: RadioProps) {
  return (
    <BaseRadio.Root
      data-slot="radio"
      className={cn(
        "relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-full ring-[1.5px] ring-ring ring-inset transition-[background-color,box-shadow] duration-base ease-out [-webkit-tap-highlight-color:transparent]",
        "data-checked:bg-ink data-checked:ring-ink data-disabled:cursor-default data-disabled:opacity-40",
        "after:absolute after:-inset-2.5 after:content-['']",
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator
        data-slot="radio-indicator"
        className="size-2.5 rounded-full bg-on-ink transition-[scale,opacity] duration-spring ease-spring data-starting-style:scale-60 data-starting-style:opacity-0"
      />
    </BaseRadio.Root>
  )
}

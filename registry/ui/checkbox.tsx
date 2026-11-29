import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

export type CheckboxProps = Omit<ComponentProps<typeof BaseCheckbox.Root>, "className"> & {
  className?: string
}

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={cn(
        "relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-full ring-[1.5px] ring-ring ring-inset transition-[background-color,box-shadow] duration-base ease-out [-webkit-tap-highlight-color:transparent]",
        "data-checked:bg-ink data-checked:ring-ink data-indeterminate:bg-ink data-indeterminate:ring-ink",
        "hover:not-data-checked:not-data-indeterminate:not-data-disabled:ring-ink-3 group-hover/row:not-data-checked:not-data-indeterminate:not-data-disabled:ring-ink-3",
        "data-disabled:cursor-default data-disabled:opacity-40",
        "after:absolute after:-inset-2.5 after:content-['']",
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator
        data-slot="checkbox-indicator"
        className="group/indicator grid place-items-center text-on-ink transition-[scale,opacity,filter] duration-spring ease-spring data-starting-style:scale-80 data-starting-style:opacity-0 data-starting-style:blur-[2px] data-ending-style:scale-80 data-ending-style:opacity-0 data-ending-style:blur-[2px] data-ending-style:duration-base data-ending-style:ease-in motion-reduce:blur-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="size-3 fill-none stroke-current group-data-indeterminate/indicator:hidden"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m2.25 6.25 2.5 2.5 5-5.5" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="hidden size-3 fill-none stroke-current group-data-indeterminate/indicator:block"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M2.5 6h7" />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  )
}

export type CheckboxGroupProps = Omit<ComponentProps<typeof BaseCheckboxGroup>, "className"> & {
  className?: string
}

export function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return <BaseCheckboxGroup data-slot="checkbox-group" className={cn("flex flex-col gap-1", className)} {...props} />
}

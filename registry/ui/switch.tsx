import { Switch as BaseSwitch } from "@base-ui/react/switch"
import type { ComponentProps } from "react"
import { cn } from "@plumbago/lib/cn"

export type SwitchProps = Omit<ComponentProps<typeof BaseSwitch.Root>, "className"> & {
  className?: string
}

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        "relative inline-flex h-[31px] w-[51px] shrink-0 cursor-pointer items-center rounded-full bg-track p-0.5 transition-colors duration-base ease-out",
        "data-checked:bg-ink data-disabled:cursor-default data-disabled:opacity-40",
        "after:absolute after:-inset-y-[7px] after:inset-x-0 after:content-['']",
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className="size-[27px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.18)] transition-[translate] duration-spring ease-spring data-checked:translate-x-5"
      />
    </BaseSwitch.Root>
  )
}

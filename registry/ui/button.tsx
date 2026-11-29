import { Button as BaseButton } from "@base-ui/react/button"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

const variants = {
  primary: "bg-ink text-on-ink",
  secondary: "bg-fill-secondary text-ink",
  plain: "bg-transparent text-ink",
  destructive: "bg-fill-secondary text-danger",
  "destructive-plain": "bg-transparent text-danger",
  "destructive-solid": "bg-danger text-on-ink",
}

const sizes = {
  lg: "h-[54px] gap-2 px-6 text-[17px]",
  md: "h-11 gap-2 px-5 text-[15px]",
  sm: "h-9 gap-1.5 px-4 text-[15px] after:absolute after:inset-x-0 after:-inset-y-1 after:content-['']",
  icon: "size-11 p-0",
  "icon-sm": "size-9 p-0 after:absolute after:-inset-1 after:content-['']",
}

export type ButtonVariant = keyof typeof variants
export type ButtonSize = keyof typeof sizes

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  className?: string
}

export function Button({ variant = "primary", size = "md", loading = false, disabled, className, children, ...props }: ButtonProps) {
  return (
    <BaseButton
      data-slot="button"
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap select-none [-webkit-tap-highlight-color:transparent]",
        "transition-control active:not-data-disabled:scale-press active:not-data-disabled:duration-[90ms]",
        "data-disabled:cursor-default data-disabled:opacity-40 [&_svg]:size-5 [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        loading && "data-disabled:opacity-100",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "inline-flex items-center gap-[inherit] transition-[opacity,filter,scale] duration-base ease-out",
          loading && "scale-98 opacity-0 blur-[8px] motion-reduce:scale-100 motion-reduce:blur-none",
        )}
      >
        {children}
      </span>
      {loading && <ButtonSpinner />}
    </BaseButton>
  )
}

function ButtonSpinner() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid place-items-center transition-[opacity,filter,scale] duration-base ease-out starting:scale-90 starting:opacity-0 starting:blur-[8px] motion-reduce:starting:scale-100 motion-reduce:starting:blur-none"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 animate-spin-turn fill-none stroke-current">
        <circle cx="10" cy="10" r="7.5" strokeWidth="2.25" className="opacity-25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
    </span>
  )
}

import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, type ReactNode, useId } from "react"

const variants = {
  neutral: "bg-track text-ink",
  slate: "bg-cat-slate-tint text-cat-slate-text",
  sage: "bg-cat-sage-tint text-cat-sage-text",
  sand: "bg-cat-sand-tint text-cat-sand-text",
  clay: "bg-cat-clay-tint text-cat-clay-text",
  rose: "bg-cat-rose-tint text-cat-rose-text",
  lilac: "bg-cat-lilac-tint text-cat-lilac-text",
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning",
  danger: "bg-danger-tint text-danger",
  info: "bg-accent-tint text-accent",
}

export type TagVariant = keyof typeof variants

export type TagProps = Omit<ComponentProps<"span">, "className"> & {
  variant?: TagVariant
  icon?: ReactNode
  onRemove?: () => void
  removeLabel?: string
  className?: string
}

export function Tag({ variant = "neutral", icon, onRemove, removeLabel, className, children, ...props }: TagProps) {
  const removable = onRemove !== undefined
  const label = removeLabel ?? (typeof children === "string" ? children : "tag")
  return (
    <span
      data-slot="tag"
      data-variant={variant}
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-semibold tracking-[0.01em] whitespace-nowrap",
        removable ? "h-7 pr-1 pl-2.5 text-[13px] leading-none" : "h-[22px] px-2 text-caption leading-none",
        variants[variant],
        className,
      )}
      {...props}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="-ml-px grid shrink-0 place-items-center [&_svg]:size-3 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:2.2]"
        >
          {icon}
        </span>
      )}
      {children}
      {removable && <TagRemove label={label} onRemove={onRemove} />}
    </span>
  )
}

function TagRemove({ label, onRemove }: { label: string; onRemove: () => void }) {
  const maskId = useId()
  return (
    <button
      type="button"
      data-slot="tag-remove"
      aria-label={`Remove ${label}`}
      onClick={onRemove}
      className="group/remove relative grid size-5 shrink-0 cursor-pointer place-items-center rounded-full after:absolute after:-inset-3 after:content-['']"
    >
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="size-4 opacity-55 transition-opacity duration-fast ease-out group-hover/remove:opacity-85 group-active/remove:opacity-100"
      >
        <mask id={maskId}>
          <rect width="16" height="16" fill="white" />
          <path d="m5.5 5.5 5 5m0-5-5 5" stroke="black" strokeWidth="1.6" strokeLinecap="round" />
        </mask>
        <circle cx="8" cy="8" r="8" fill="currentColor" mask={`url(#${maskId})`} />
      </svg>
    </button>
  )
}

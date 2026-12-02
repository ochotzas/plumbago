import { cn } from "@plumbago/lib/cn"
import { springEasing } from "@plumbago/lib/spring"
import { type ComponentProps, type ReactNode, useId, useLayoutEffect, useRef, useState } from "react"

const leaveMs = 260
const changeMs = 350

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function neighbourRemoveButton(tag: HTMLElement) {
  const tags = [...(tag.parentElement?.querySelectorAll<HTMLElement>(":scope > [data-slot=tag]:not([data-leaving])") ?? [])]
  const index = tags.indexOf(tag)
  const neighbour = tags[index + 1] ?? tags[index - 1]
  return neighbour?.querySelector<HTMLButtonElement>("[data-slot=tag-remove]") ?? null
}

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
  const rootRef = useRef<HTMLSpanElement>(null)
  const [leaving, setLeaving] = useState(false)
  const removable = onRemove !== undefined
  const text = typeof children === "string" || typeof children === "number" ? String(children) : null
  const label = removeLabel ?? text ?? "tag"
  const look = `${variant}:${text ?? ""}`
  const previousLook = useRef(look)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (previousLook.current === look) return
    previousLook.current = look
    if (!root || typeof root.animate !== "function") return
    const keyframes = prefersReducedMotion()
      ? [{ opacity: 0.4 }, { opacity: 1 }]
      : [
          { opacity: 0.4, filter: "blur(3px)", transform: "scale(0.92)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ]
    root.animate(keyframes, { duration: changeMs, easing: springEasing(root) })
  }, [look])

  function remove() {
    const root = rootRef.current
    if (!root || leaving || !onRemove) return
    const focusTarget = root.contains(document.activeElement) ? neighbourRemoveButton(root) : null
    const finish = () => {
      onRemove()
      focusTarget?.focus()
    }
    setLeaving(true)
    if (typeof root.animate !== "function") {
      finish()
      return
    }
    const gap = Number.parseFloat(getComputedStyle(root.parentElement ?? root).columnGap) || 0
    const width = root.offsetWidth
    const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(root)
    const keyframes = prefersReducedMotion()
      ? [{ opacity: 1 }, { opacity: 0 }]
      : [
          { opacity: 1, filter: "blur(0px)", transform: "scale(1)", width: `${width}px`, paddingInlineStart, paddingInlineEnd, marginInlineEnd: "0px" },
          {
            opacity: 0,
            filter: "blur(3px)",
            transform: "scale(0.9)",
            width: "0px",
            paddingInlineStart: "0px",
            paddingInlineEnd: "0px",
            marginInlineEnd: `${-gap}px`,
          },
        ]
    const leave = root.animate(keyframes, { duration: leaveMs, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" })
    leave.finished.then(finish, () => {})
  }

  return (
    <span
      ref={rootRef}
      data-slot="tag"
      data-variant={variant}
      data-leaving={leaving ? "" : undefined}
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-base ease-out data-leaving:pointer-events-none data-leaving:overflow-hidden",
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
      {removable && <TagRemove label={label} onRemove={remove} />}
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

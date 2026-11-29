import { cn } from "@plumbago/lib/cn"
import { Button, type ButtonProps } from "@plumbago/ui/button"
import { type ComponentProps, createContext, useContext, useLayoutEffect, useRef, useState } from "react"

type PartProps<T extends keyof React.JSX.IntrinsicElements = "div"> = Omit<ComponentProps<T>, "className"> & { className?: string }

const tones = {
  info: { fill: "bg-accent-tint", icon: "text-accent" },
  success: { fill: "bg-success-tint", icon: "text-success" },
  warning: { fill: "bg-warning-tint", icon: "text-warning" },
  danger: { fill: "bg-danger-tint", icon: "text-danger" },
}

export type BannerTone = keyof typeof tones

const ToneContext = createContext<BannerTone>("info")

export type BannerProps = PartProps<"div"> & {
  tone?: BannerTone
  open?: boolean
  onExitComplete?: () => void
}

const leavingTransition =
  "data-leaving:overflow-hidden data-leaving:my-0 data-leaving:py-0 data-leaving:opacity-0 data-leaving:blur-[8px] data-leaving:-translate-y-1 data-leaving:scale-98 motion-reduce:data-leaving:translate-y-0 motion-reduce:data-leaving:scale-100 motion-reduce:data-leaving:blur-none data-leaving:[transition:opacity_var(--pb-dur-base)_var(--pb-ease-in),translate_var(--pb-dur-base)_var(--pb-ease-in),scale_var(--pb-dur-base)_var(--pb-ease-in),filter_var(--pb-dur-base)_var(--pb-ease-in),height_var(--pb-dur-spring)_var(--pb-spring)_var(--pb-dur-base),padding_var(--pb-dur-spring)_var(--pb-spring)_var(--pb-dur-base),margin_var(--pb-dur-spring)_var(--pb-spring)_var(--pb-dur-base)]"

export function Banner({ tone = "info", open = true, onExitComplete, role, ref, className, children, ...props }: BannerProps) {
  const [present, setPresent] = useState(open)
  const elementRef = useRef<HTMLDivElement | null>(null)
  const exitCompleteRef = useRef(onExitComplete)
  exitCompleteRef.current = onExitComplete
  if (open && !present) setPresent(true)
  const leaving = present && !open

  useLayoutEffect(() => {
    const element = elementRef.current
    if (!leaving || !element) return
    let cancelled = false
    element.style.height = `${element.getBoundingClientRect().height}px`
    element.getBoundingClientRect()
    element.dataset.leaving = ""
    element.style.height = "0px"
    Promise.all(element.getAnimations().map((animation) => animation.finished))
      .then(() => {
        if (cancelled) return
        setPresent(false)
        exitCompleteRef.current?.()
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
      element.style.height = ""
      delete element.dataset.leaving
    }
  }, [leaving])

  if (!present) return null

  return (
    <ToneContext.Provider value={tone}>
      <div
        data-slot="banner"
        data-tone={tone}
        role={role ?? (tone === "danger" ? "alert" : "status")}
        inert={leaving}
        ref={(node) => {
          elementRef.current = node
          if (typeof ref === "function") ref(node)
          else if (ref) ref.current = node
        }}
        className={cn(
          "@container w-full rounded-lg px-4 py-3 text-body text-ink transition-[opacity,translate,scale,filter] duration-spring ease-spring in-[.on-surface]:rounded-md",
          "starting:translate-y-1.5 starting:scale-98 starting:opacity-0 starting:blur-[8px] motion-reduce:starting:translate-y-0 motion-reduce:starting:scale-100 motion-reduce:starting:blur-none",
          leavingTransition,
          tones[tone].fill,
          className,
        )}
        {...props}
      >
        <div className="grid grid-cols-[auto_1fr_auto] items-start @sm:flex @sm:gap-3">{children}</div>
      </div>
    </ToneContext.Provider>
  )
}

export function BannerIcon({ className, ...props }: PartProps<"span">) {
  const tone = useContext(ToneContext)
  return (
    <span
      data-slot="banner-icon"
      aria-hidden="true"
      className={cn("col-start-1 row-start-1 mr-3 mt-0.5 grid size-5 shrink-0 place-items-center @sm:mr-0 [&_svg]:size-5", tones[tone].icon, className)}
      {...props}
    />
  )
}

export function BannerContent({ className, ...props }: PartProps<"div">) {
  return <div data-slot="banner-content" className={cn("col-start-2 row-start-1 min-w-0 flex-1 py-0.5", className)} {...props} />
}

export function BannerTitle({ className, ...props }: PartProps<"p">) {
  return <p data-slot="banner-title" className={cn("text-body/6 font-medium text-ink", className)} {...props} />
}

export function BannerDescription({ className, ...props }: PartProps<"p">) {
  return <p data-slot="banner-description" className={cn("text-body/6 font-normal text-ink", className)} {...props} />
}

export function BannerAction({ className, ...props }: Omit<ButtonProps, "variant" | "size">) {
  return (
    <Button
      data-slot="banner-action"
      variant="plain"
      size="sm"
      className={cn(
        "col-start-2 row-start-2 -mb-1 -ml-3 mt-1 justify-self-start px-3 after:absolute after:inset-x-0 after:-inset-y-1 @sm:m-0 @sm:-my-1 @sm:-mr-3 @sm:shrink-0 @sm:self-center",
        className,
      )}
      {...props}
    />
  )
}

export function BannerClose({ className, children, ...props }: Omit<ButtonProps, "variant" | "size">) {
  return (
    <Button
      data-slot="banner-close"
      variant="plain"
      size="icon-sm"
      aria-label="Dismiss"
      className={cn(
        "col-start-3 row-start-1 ml-3 -mt-1 -mr-2.5 -mb-1.5 self-start text-ink-2 after:absolute after:-inset-1 @sm:m-0 @sm:-my-1.5 @sm:-mr-2.5 @sm:shrink-0 @sm:self-center",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      )}
    </Button>
  )
}

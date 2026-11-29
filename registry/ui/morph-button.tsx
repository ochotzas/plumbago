import { cn } from "@plumbago/lib/cn"
import { type Settle, settleSpring } from "@plumbago/lib/spring"
import { Button, type ButtonProps } from "@plumbago/ui/button"
import { useEffect, useId, useLayoutEffect, useRef } from "react"

export type MorphButtonStatus = "idle" | "working" | "done" | "error"

export type MorphButtonProps = Omit<ButtonProps, "variant" | "size" | "loading" | "className" | "children"> & {
  status?: MorphButtonStatus
  progress?: number
  workingLabel?: string
  doneLabel?: string
  error?: string
  fullWidth?: boolean
  doneDuration?: number
  onDoneComplete?: () => void
  className?: string
  children: string
}

const ringCircumference = 75.4

const clearDelay = { working: 140, done: 120, idle: 120, error: 120 }

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function naturalWidth(button: HTMLElement) {
  const inlineWidth = button.style.width
  button.style.width = ""
  const width = button.offsetWidth
  button.style.width = inlineWidth
  return width
}

export function MorphButton({
  status = "idle",
  progress,
  workingLabel = "Working…",
  doneLabel = "Done",
  error,
  fullWidth = false,
  doneDuration = 1100,
  onDoneComplete,
  disabled,
  className,
  children,
  ...props
}: MorphButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const doneContentRef = useRef<HTMLSpanElement | null>(null)
  const widthSpring = useRef<Settle | null>(null)
  const widthDelay = useRef<number>(undefined)
  const previousStatus = useRef(status)
  const onDoneCompleteRef = useRef(onDoneComplete)
  const errorId = useId()

  useEffect(() => {
    onDoneCompleteRef.current = onDoneComplete
  })

  useLayoutEffect(() => {
    const button = buttonRef.current
    if (!button || prefersReducedMotion()) return
    const initial = previousStatus.current
    if (initial === "working") button.style.width = `${button.offsetHeight}px`
    else if (initial === "done") button.style.width = `${doneContentRef.current?.offsetWidth ?? 0}px`
  }, [])

  useLayoutEffect(() => {
    if (previousStatus.current === status) return
    previousStatus.current = status
    const button = buttonRef.current
    if (!button) return
    widthSpring.current?.stop()
    window.clearTimeout(widthDelay.current)
    if (prefersReducedMotion()) {
      button.style.width = ""
      return
    }
    const returnsToRest = status === "idle" || status === "error"
    const from = button.offsetWidth
    button.style.width = `${from}px`
    widthDelay.current = window.setTimeout(() => {
      const start = button.offsetWidth
      const target = returnsToRest ? naturalWidth(button) : status === "working" ? button.offsetHeight : (doneContentRef.current?.offsetWidth ?? 0)
      widthSpring.current = settleSpring(
        start,
        target,
        0,
        (value) => {
          button.style.width = `${value}px`
        },
        () => {
          if (returnsToRest) button.style.width = ""
        },
      )
    }, clearDelay[status])
  }, [status])

  useEffect(
    () => () => {
      widthSpring.current?.stop()
      window.clearTimeout(widthDelay.current)
    },
    [],
  )

  useEffect(() => {
    if (status !== "done") return
    const timer = window.setTimeout(() => onDoneCompleteRef.current?.(), doneDuration)
    return () => window.clearTimeout(timer)
  }, [status, doneDuration])

  const busy = status === "working"
  const showsLabel = status === "idle" || status === "error"
  const known = progress !== undefined
  const announcement = busy ? workingLabel : status === "done" ? doneLabel : status === "error" ? error : ""

  return (
    <div data-slot="morph-button" className={cn("inline-flex flex-col items-center gap-2", fullWidth && "flex w-full", className)}>
      <Button
        ref={buttonRef}
        data-slot="morph-button-trigger"
        data-status={status}
        {...props}
        disabled={busy || disabled}
        focusableWhenDisabled={busy}
        aria-busy={busy || undefined}
        aria-describedby={status === "error" && error ? errorId : props["aria-describedby"]}
        className={cn(
          "max-w-full overflow-hidden px-0 data-disabled:data-[status=working]:opacity-100 data-disabled:data-[status=done]:opacity-100",
          "data-[status=error]:animate-shake motion-reduce:data-[status=error]:animate-none",
          fullWidth && "w-full",
        )}
      >
        <span className="grid">
          <span
            data-slot="morph-button-label"
            aria-hidden={showsLabel ? undefined : true}
            className={cn(
              "col-start-1 row-start-1 inline-flex items-center justify-center px-5 transition-[opacity,filter,scale]",
              showsLabel ? "delay-[120ms] duration-spring ease-spring" : "scale-98 opacity-0 delay-0 duration-[140ms] ease-in motion-safe:blur-[8px]",
            )}
          >
            {children}
          </span>
          <span
            data-slot="morph-button-working"
            aria-hidden="true"
            className={cn(
              "col-start-1 row-start-1 hidden items-center justify-center px-5 transition-opacity duration-fast ease-out motion-reduce:inline-flex",
              !busy && "opacity-0",
            )}
          >
            {workingLabel}
          </span>
          <span
            data-slot="morph-button-ring"
            aria-hidden="true"
            className={cn(
              "absolute inset-0 grid place-items-center transition-[scale,opacity,filter] motion-reduce:hidden",
              busy
                ? "scale-100 opacity-100 delay-[160ms] duration-spring ease-spring"
                : "scale-50 opacity-0 delay-0 duration-[120ms] ease-in motion-safe:blur-[4px]",
            )}
          >
            <svg aria-hidden="true" viewBox="0 0 32 32" className={cn("size-[30px]! fill-none stroke-on-ink", !known && busy && "animate-spin-turn")}>
              <circle cx="16" cy="16" r="12" strokeWidth="3" className="opacity-25" />
              <circle
                data-slot="morph-button-arc"
                cx="16"
                cy="16"
                r="12"
                strokeWidth="3"
                strokeLinecap="round"
                transform="rotate(-90 16 16)"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringCircumference * (known ? 1 - Math.min(1, Math.max(0, progress)) : 0.72)}
                className="transition-[stroke-dashoffset] duration-base ease-out"
              />
            </svg>
          </span>
          <span
            data-slot="morph-button-done"
            aria-hidden="true"
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-[scale,opacity,filter] motion-reduce:static motion-reduce:col-start-1 motion-reduce:row-start-1 motion-reduce:duration-fast motion-reduce:ease-out",
              status === "done"
                ? "scale-100 opacity-100 delay-[130ms] duration-spring ease-spring"
                : "scale-50 opacity-0 delay-0 duration-[120ms] ease-in motion-safe:blur-[4px] motion-reduce:scale-100",
            )}
          >
            <span ref={doneContentRef} className="inline-flex items-center gap-2 px-5">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4! fill-none stroke-current"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8.5 6.5 12 13 4.5" />
              </svg>
              {doneLabel}
            </span>
          </span>
        </span>
      </Button>
      {status === "error" && error && (
        <p
          id={errorId}
          data-slot="morph-button-error"
          className="text-center text-footnote text-danger transition-opacity duration-base ease-out starting:opacity-0"
        >
          {error}
        </p>
      )}
      <p data-slot="morph-button-status" role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  )
}

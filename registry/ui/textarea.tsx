import { Field } from "@base-ui/react/field"
import { cn } from "@plumbago/lib/cn"
import { FieldDescription, FieldError, FieldLabel, FieldRoot, fieldControlStyle } from "@plumbago/ui/field"
import { type ComponentProps, type ReactNode, useCallback, useEffect, useRef, useState } from "react"

export type TextareaProps = Omit<ComponentProps<"textarea">, "className"> & { className?: string }

type Overflow = { above: boolean; below: boolean }

const edgeStyle = cn(
  "pointer-events-none absolute inset-x-0 z-1 h-(--pb-fade-size) opacity-0 transition-opacity duration-base ease-out",
  "before:absolute before:inset-0 before:backdrop-blur-(--pb-fade-blur) before:content-[''] before:[-webkit-backdrop-filter:blur(var(--pb-fade-blur))]",
  "[@media(prefers-reduced-transparency:reduce)]:before:hidden",
)

function useOverflow() {
  const elementRef = useRef<HTMLTextAreaElement | null>(null)
  const [overflow, setOverflow] = useState<Overflow>({ above: false, below: false })

  const measure = useCallback(() => {
    const element = elementRef.current
    if (!element) return
    const above = element.scrollTop > 1
    const below = element.scrollTop + element.clientHeight < element.scrollHeight - 1
    setOverflow((current) => (current.above === above && current.below === below ? current : { above, below }))
  }, [])

  useEffect(() => {
    const element = elementRef.current
    if (!element) return
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    element.addEventListener("scroll", measure, { passive: true })
    element.addEventListener("input", measure)
    return () => {
      observer.disconnect()
      element.removeEventListener("scroll", measure)
      element.removeEventListener("input", measure)
    }
  }, [measure])

  return { elementRef, overflow }
}

export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  const { elementRef, overflow } = useOverflow()

  return (
    <span
      data-slot="textarea-frame"
      data-overflow-above={overflow.above ? "" : undefined}
      data-overflow-below={overflow.below ? "" : undefined}
      className="group/textarea relative block w-full rounded-md"
    >
      <Field.Control
        ref={elementRef}
        data-slot="textarea"
        render={<textarea rows={rows} {...props} />}
        className={cn(
          fieldControlStyle,
          "block field-sizing-content min-h-[104px] max-h-[320px] resize-none overscroll-contain px-4 py-3.5 [scrollbar-width:thin]",
          className,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          edgeStyle,
          "top-0 rounded-t-md bg-[linear-gradient(var(--pb-fill-field),transparent)] before:rounded-t-md before:[mask-image:linear-gradient(#000_25%,transparent)] group-data-overflow-above/textarea:opacity-100",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          edgeStyle,
          "bottom-0 rounded-b-md bg-[linear-gradient(transparent,var(--pb-fill-field))] before:rounded-b-md before:[mask-image:linear-gradient(transparent,#000_75%)] group-data-overflow-below/textarea:opacity-100",
        )}
      />
    </span>
  )
}

export type TextareaFieldProps = TextareaProps & {
  label: ReactNode
  description?: ReactNode
  error?: ReactNode
  shakeKey?: number
}

export function TextareaField({ label, description, error, shakeKey, className, ...textareaProps }: TextareaFieldProps) {
  return (
    <FieldRoot shakeKey={shakeKey} invalid={error ? true : undefined} disabled={textareaProps.disabled} className={className}>
      <FieldLabel>{label}</FieldLabel>
      <Textarea {...textareaProps} />
      {error ? <FieldError match>{error}</FieldError> : description && <FieldDescription>{description}</FieldDescription>}
    </FieldRoot>
  )
}

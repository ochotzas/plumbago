import { Field } from "@base-ui/react/field"
import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, useEffect, useRef } from "react"

type WithClassName<T> = Omit<T, "className"> & { className?: string }

export type FieldRootProps = WithClassName<ComponentProps<typeof Field.Root>> & {
  shakeKey?: number
}

function replayShake(element: HTMLElement) {
  for (const control of element.querySelectorAll<HTMLElement>("[data-invalid], [data-slot=input-group]:has([data-invalid])")) {
    control.style.animation = "none"
    void control.offsetWidth
    control.style.removeProperty("animation")
  }
}

export function FieldRoot({ className, shakeKey, ref, ...props }: FieldRootProps) {
  const elementRef = useRef<HTMLDivElement | null>(null)
  const previousKey = useRef(shakeKey)

  useEffect(() => {
    if (shakeKey === previousKey.current) return
    previousKey.current = shakeKey
    if (elementRef.current) replayShake(elementRef.current)
  }, [shakeKey])

  return (
    <Field.Root
      data-slot="field"
      ref={(node) => {
        elementRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
      className={cn("group/field flex w-full flex-col items-stretch gap-2", className)}
      {...props}
    />
  )
}

export type FieldLabelProps = WithClassName<ComponentProps<typeof Field.Label>>

export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return <Field.Label data-slot="field-label" className={cn("ml-1 text-footnote font-medium text-ink-2", className)} {...props} />
}

export type FieldDescriptionProps = WithClassName<ComponentProps<typeof Field.Description>>

export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <Field.Description data-slot="field-description" className={cn("ml-1 text-footnote text-ink-2 group-data-invalid/field:hidden", className)} {...props} />
  )
}

export type FieldErrorProps = WithClassName<ComponentProps<typeof Field.Error>>

export function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <Field.Error
      data-slot="field-error"
      className={cn(
        "ml-1 text-footnote text-danger transition-[opacity,translate,filter] duration-spring ease-spring starting:-translate-y-1 starting:opacity-0 motion-safe:starting:blur-[4px] motion-reduce:starting:translate-y-0",
        className,
      )}
      {...props}
    />
  )
}

export const fieldControlStyle = [
  "w-full rounded-md border-0 bg-fill-field text-body text-ink outline-none placeholder:text-ink-3",
  "transition-shadow duration-fast ease-out focus:ring-2 focus:ring-accent",
  "data-invalid:animate-shake motion-reduce:data-invalid:animate-none data-invalid:ring-2 data-invalid:ring-danger data-invalid:focus:ring-danger",
  "disabled:cursor-not-allowed disabled:opacity-40",
]

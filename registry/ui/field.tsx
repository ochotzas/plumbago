import { Field } from "@base-ui/react/field"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

type WithClassName<T> = Omit<T, "className"> & { className?: string }

export type FieldRootProps = WithClassName<ComponentProps<typeof Field.Root>>

export function FieldRoot({ className, ...props }: FieldRootProps) {
  return <Field.Root data-slot="field" className={cn("flex w-full flex-col items-stretch gap-2", className)} {...props} />
}

export type FieldLabelProps = WithClassName<ComponentProps<typeof Field.Label>>

export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return <Field.Label data-slot="field-label" className={cn("ml-1 text-footnote font-medium text-ink-2", className)} {...props} />
}

export type FieldDescriptionProps = WithClassName<ComponentProps<typeof Field.Description>>

export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return <Field.Description data-slot="field-description" className={cn("ml-1 text-footnote text-ink-2", className)} {...props} />
}

export type FieldErrorProps = WithClassName<ComponentProps<typeof Field.Error>>

export function FieldError({ className, ...props }: FieldErrorProps) {
  return <Field.Error data-slot="field-error" className={cn("ml-1 text-footnote text-danger", className)} {...props} />
}

export const fieldControlStyle = [
  "w-full rounded-md border-0 bg-fill-field text-body text-ink outline-none placeholder:text-ink-3",
  "transition-shadow duration-fast ease-out focus:ring-2 focus:ring-accent",
  "data-invalid:animate-shake motion-reduce:data-invalid:animate-none data-invalid:ring-2 data-invalid:ring-danger data-invalid:focus:ring-danger",
  "disabled:cursor-not-allowed disabled:opacity-40",
]

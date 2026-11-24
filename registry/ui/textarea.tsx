import { Field } from "@base-ui/react/field"
import { cn } from "@plumbago/lib/cn"
import { FieldDescription, FieldError, FieldLabel, FieldRoot, fieldControlStyle } from "@plumbago/ui/field"
import type { ComponentProps, ReactNode } from "react"

export type TextareaProps = Omit<ComponentProps<"textarea">, "className"> & { className?: string }

export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  return (
    <Field.Control
      data-slot="textarea"
      render={<textarea rows={rows} {...props} />}
      className={cn(fieldControlStyle, "field-sizing-content min-h-[104px] max-h-[320px] resize-none px-4 py-3.5", className)}
    />
  )
}

export type TextareaFieldProps = TextareaProps & {
  label: ReactNode
  description?: ReactNode
  error?: ReactNode
}

export function TextareaField({ label, description, error, className, ...textareaProps }: TextareaFieldProps) {
  return (
    <FieldRoot invalid={error ? true : undefined} disabled={textareaProps.disabled} className={className}>
      <FieldLabel>{label}</FieldLabel>
      <Textarea {...textareaProps} />
      {error ? <FieldError match>{error}</FieldError> : description && <FieldDescription>{description}</FieldDescription>}
    </FieldRoot>
  )
}

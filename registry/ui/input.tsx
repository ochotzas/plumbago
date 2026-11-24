import { Field } from "@base-ui/react/field"
import { Input as BaseInput } from "@base-ui/react/input"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@plumbago/lib/cn"

type WithClassName<T> = Omit<T, "className"> & { className?: string }

export function FieldRoot({ className, ...props }: WithClassName<ComponentProps<typeof Field.Root>>) {
  return <Field.Root data-slot="field" className={cn("flex w-full flex-col items-stretch gap-2", className)} {...props} />
}

export function FieldLabel({ className, ...props }: WithClassName<ComponentProps<typeof Field.Label>>) {
  return <Field.Label data-slot="field-label" className={cn("ml-1 text-footnote font-medium text-ink-2", className)} {...props} />
}

export function FieldDescription({ className, ...props }: WithClassName<ComponentProps<typeof Field.Description>>) {
  return <Field.Description data-slot="field-description" className={cn("ml-1 text-footnote text-ink-2", className)} {...props} />
}

export function FieldError({ className, ...props }: WithClassName<ComponentProps<typeof Field.Error>>) {
  return <Field.Error data-slot="field-error" className={cn("ml-1 text-footnote text-danger", className)} {...props} />
}

const inputStyle = [
  "w-full rounded-md border-0 bg-fill-field text-body text-ink outline-none placeholder:text-ink-3",
  "transition-shadow duration-fast ease-out focus:ring-2 focus:ring-accent",
  "data-invalid:ring-2 data-invalid:ring-danger data-invalid:focus:ring-danger",
  "disabled:cursor-not-allowed disabled:opacity-40",
]

export function Input({ className, ...props }: WithClassName<ComponentProps<typeof BaseInput>>) {
  return <BaseInput data-slot="input" className={cn(inputStyle, "h-[52px] px-4", className)} {...props} />
}

export type TextFieldProps = WithClassName<ComponentProps<typeof BaseInput>> & {
  label: ReactNode
  description?: ReactNode
  error?: ReactNode
}

export function TextField({ label, description, error, className, ...inputProps }: TextFieldProps) {
  return (
    <FieldRoot invalid={error ? true : undefined} disabled={inputProps.disabled} className={className}>
      <FieldLabel>{label}</FieldLabel>
      <Input {...inputProps} />
      {error ? <FieldError match>{error}</FieldError> : description && <FieldDescription>{description}</FieldDescription>}
    </FieldRoot>
  )
}

export function SearchInput({ className, ...props }: WithClassName<ComponentProps<typeof BaseInput>>) {
  return (
    <div data-slot="search-input" className="relative w-full">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 fill-none stroke-ink-3"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
      <BaseInput
        type="search"
        className={cn(inputStyle, "h-11 pr-4 pl-10 [&::-webkit-search-cancel-button]:appearance-none", className)}
        {...props}
      />
    </div>
  )
}

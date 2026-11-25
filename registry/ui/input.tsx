import { Input as BaseInput } from "@base-ui/react/input"
import { cn } from "@plumbago/lib/cn"
import { FieldDescription, FieldError, FieldLabel, FieldRoot, fieldControlStyle } from "@plumbago/ui/field"
import type { ComponentProps, ReactNode } from "react"

export { FieldDescription, FieldError, FieldLabel, FieldRoot }

type WithClassName<T> = Omit<T, "className"> & { className?: string }

export function Input({ className, ...props }: WithClassName<ComponentProps<typeof BaseInput>>) {
  return <BaseInput data-slot="input" className={cn(fieldControlStyle, "h-[52px] px-4", className)} {...props} />
}

export type TextFieldProps = WithClassName<ComponentProps<typeof BaseInput>> & {
  label: ReactNode
  description?: ReactNode
  error?: ReactNode
  shakeKey?: number
}

export function TextField({ label, description, error, shakeKey, className, ...inputProps }: TextFieldProps) {
  return (
    <FieldRoot shakeKey={shakeKey} invalid={error ? true : undefined} disabled={inputProps.disabled} className={className}>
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
      <BaseInput type="search" className={cn(fieldControlStyle, "h-11 pr-4 pl-10 [&::-webkit-search-cancel-button]:appearance-none", className)} {...props} />
    </div>
  )
}

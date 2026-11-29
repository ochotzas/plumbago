import { FieldError, FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { Input } from "@plumbago/ui/input"

export default function FieldValidation() {
  return (
    <FieldRoot className="max-w-80" validationMode="onBlur">
      <FieldLabel>Email for receipts</FieldLabel>
      <Input type="email" required placeholder="name@example.com" />
      <FieldError match="valueMissing">Enter an email address.</FieldError>
      <FieldError match="typeMismatch">That doesn't look like an email address.</FieldError>
    </FieldRoot>
  )
}

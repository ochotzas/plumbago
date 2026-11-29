import { FieldDescription, FieldLabel, FieldRoot, PasswordInput } from "@plumbago/ui/input"

export default function InputPassword() {
  return (
    <FieldRoot className="max-w-80">
      <FieldLabel>Staff PIN</FieldLabel>
      <PasswordInput inputMode="numeric" defaultValue="4821" />
      <FieldDescription>Used to open the till and void orders.</FieldDescription>
    </FieldRoot>
  )
}

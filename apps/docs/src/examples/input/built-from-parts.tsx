import { FieldDescription, FieldLabel, FieldRoot, Input } from "@plumbago/ui/input"

export default function InputBuiltFromParts() {
  return (
    <FieldRoot className="max-w-sm">
      <FieldLabel>Table name</FieldLabel>
      <Input placeholder="Window 4" />
      <FieldDescription>Guests see this when they scan the QR code.</FieldDescription>
    </FieldRoot>
  )
}

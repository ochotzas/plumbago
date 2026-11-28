import { FormInput } from "lucide-react"

export const icon = FormInput

export const aliases = ["label", "form", "form field"]

export const usage = `import { FieldDescription, FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { Input } from "@plumbago/ui/input"

<FieldRoot>
  <FieldLabel>Table name</FieldLabel>
  <Input placeholder="Window 4" />
  <FieldDescription>Guests see this when they scan the QR code.</FieldDescription>
</FieldRoot>`

export const examples = ["demo", "validation", "with-a-textarea"]

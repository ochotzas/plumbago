import { FormInput } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = FormInput

export const aliases = ["label", "form", "form field"]

export const usage = `import { FieldDescription, FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { Input } from "@plumbago/ui/input"
import type { ExampleNote } from "../../site/content.ts"

<FieldRoot>
  <FieldLabel>Table name</FieldLabel>
  <Input placeholder="Window 4" />
  <FieldDescription>Guests see this when they scan the QR code.</FieldDescription>
</FieldRoot>`

export const examples = ["demo", "validation", "with-a-textarea"]

export const notes: ExampleNote[] = [
  { example: "validation", text: "a wrong value shakes the field once", pointsTo: '[data-slot="input"]', align: "end" },
  { example: "demo", text: "the hint is tied to the input for screen readers", pointsTo: '[data-slot="field-description"]', align: "start" },
]

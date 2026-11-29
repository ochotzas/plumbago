import { FieldDescription, FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { Textarea } from "@plumbago/ui/textarea"

export default function FieldWithATextarea() {
  return (
    <FieldRoot className="max-w-80">
      <FieldLabel>Note for the kitchen</FieldLabel>
      <Textarea placeholder="No onions on table 4's mains" />
      <FieldDescription>Printed on the ticket.</FieldDescription>
    </FieldRoot>
  )
}

import { FieldDescription, FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { TimePicker } from "@plumbago/ui/time-picker"

export default function TimePickerWithAField() {
  return (
    <FieldRoot className="max-w-sm">
      <FieldLabel htmlFor="arrival">Arrival time</FieldLabel>
      <TimePicker id="arrival" name="arrival" placeholder="Select a time" />
      <FieldDescription>We hold your table for 15 minutes.</FieldDescription>
    </FieldRoot>
  )
}

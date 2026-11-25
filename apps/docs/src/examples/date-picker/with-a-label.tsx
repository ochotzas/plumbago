import { DatePicker } from "@plumbago/ui/date-picker"
import { FieldDescription, FieldLabel, FieldRoot } from "@plumbago/ui/field"

export default function DatePickerWithALabel() {
  return (
    <FieldRoot className="max-w-sm">
      <FieldLabel id="tasting-date-label" nativeLabel={false} render={<div />}>
        Tasting menu date
      </FieldLabel>
      <DatePicker name="tasting-date" aria-labelledby="tasting-date-label" aria-describedby="tasting-date-help" placeholder="Choose a date" />
      <FieldDescription id="tasting-date-help">We serve the tasting menu on Fridays and Saturdays.</FieldDescription>
    </FieldRoot>
  )
}

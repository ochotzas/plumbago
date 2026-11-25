import { DatePicker } from "@plumbago/ui/date-picker"

export default function DatePickerRange() {
  return (
    <div className="w-full max-w-sm">
      <DatePicker mode="range" aria-label="Holiday closure" placeholder="Holiday closure" />
    </div>
  )
}

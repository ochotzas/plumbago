import { DatePicker } from "@plumbago/ui/date-picker"

export default function DatePickerRange() {
  return (
    <div className="w-full max-w-80">
      <DatePicker
        mode="range"
        aria-label="Holiday closure"
        placeholder="Holiday closure"
        clearable
        rangeSuffix={(nights) => (nights < 1 ? null : `${nights + 1} days closed`)}
      />
    </div>
  )
}

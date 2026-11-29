import { DatePicker } from "@plumbago/ui/date-picker"

export default function DatePickerDemo() {
  return (
    <div className="w-full max-w-80">
      <DatePicker aria-label="Booking date" placeholder="Book a table for" clearable />
    </div>
  )
}

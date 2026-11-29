import { DatePicker, type DatePreset } from "@plumbago/ui/date-picker"

const day = (offset: number) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return date
}

const saturday = () => day((6 - new Date().getDay() + 7) % 7 || 7)

const presets: DatePreset[] = [
  { label: "Today", date: day(0) },
  { label: "Tomorrow", date: day(1) },
  { label: "This weekend", date: saturday() },
  { label: "Next week", date: day(7) },
]

export default function DatePickerPresets() {
  return (
    <div className="w-full max-w-80">
      <DatePicker aria-label="Booking date" placeholder="Book a table for" presets={presets} />
    </div>
  )
}

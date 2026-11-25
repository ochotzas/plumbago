import { TimePicker } from "@plumbago/ui/time-picker"

export default function TimePickerLimitedHours() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <span className="ml-1 text-footnote font-medium text-ink-2">Reservation</span>
      <TimePicker aria-label="Reservation" min="17:00" max="22:30" minuteStep={15} defaultValue="19:00" footnote="Seating 17:00 to 22:30" />
    </div>
  )
}

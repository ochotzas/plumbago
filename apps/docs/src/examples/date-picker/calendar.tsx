import { Calendar } from "@plumbago/ui/date-picker"
import { Island } from "@plumbago/ui/island"

export default function DatePickerCalendar() {
  return (
    <Island className="w-full max-w-sm">
      <Calendar aria-label="Reservation date" defaultValue={new Date()} />
    </Island>
  )
}

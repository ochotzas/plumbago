import { DatePicker } from "@plumbago/ui/date-picker"

const closedMondays = (date: Date) => date.getDay() === 1

export default function DatePickerUnavailableDays() {
  return (
    <div className="w-full max-w-80">
      <DatePicker aria-label="Booking date" placeholder="We are closed on Mondays" isDateUnavailable={closedMondays} min={new Date()} />
    </div>
  )
}

import { DatePicker } from "@plumbago/ui/date-picker"

const fullyBooked = new Set([3, 4, 10, 11, 17, 18, 24, 25])

const isFullyBooked = (date: Date) => date.getDay() === 1 || fullyBooked.has(date.getDate())

export default function DatePickerUnavailableDays() {
  return (
    <div className="w-full max-w-80">
      <DatePicker aria-label="Booking date" placeholder="Closed Mondays, some nights full" isDateUnavailable={isFullyBooked} />
    </div>
  )
}

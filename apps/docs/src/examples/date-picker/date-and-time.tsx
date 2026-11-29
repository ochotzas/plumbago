import { DatePicker } from "@plumbago/ui/date-picker"
import { FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { TimePicker } from "@plumbago/ui/time-picker"
import { useState } from "react"

const inWords = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" })

export default function DatePickerDateAndTime() {
  const [date, setDate] = useState<Date | null>(null)
  const [time, setTime] = useState<string | null>("19:30")
  const reservation = date && time ? `${inWords.format(date)} at ${time}` : "Choose a date and a time"

  return (
    <div className="flex w-full max-w-80 flex-col gap-4">
      <FieldRoot>
        <FieldLabel id="reservation-date-label" nativeLabel={false} render={<div />}>
          Reservation
        </FieldLabel>
        <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] gap-2">
          <DatePicker aria-labelledby="reservation-date-label" placeholder="Date" value={date} onValueChange={setDate} />
          <TimePicker aria-label="Time" value={time} onValueChange={setTime} minuteStep={15} min="17:00" max="22:30" />
        </div>
      </FieldRoot>
      <p
        key={reservation}
        aria-live="polite"
        className="text-footnote text-ink-2 transition-[opacity,translate,scale,filter] duration-spring ease-spring starting:translate-y-1.5 starting:scale-98 starting:opacity-0 starting:blur-[8px] motion-reduce:starting:translate-y-0 motion-reduce:starting:scale-100 motion-reduce:starting:blur-none"
      >
        {reservation}
      </p>
    </div>
  )
}

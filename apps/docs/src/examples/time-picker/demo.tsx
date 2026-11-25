import { TimePicker } from "@plumbago/ui/time-picker"
import { useState } from "react"

export default function TimePickerDemo() {
  const [arrival, setArrival] = useState<string | null>("19:30")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <span className="ml-1 text-footnote font-medium text-ink-2">Arrival time</span>
      <TimePicker aria-label="Arrival time" value={arrival} onValueChange={setArrival} placeholder="Select a time" />
    </div>
  )
}

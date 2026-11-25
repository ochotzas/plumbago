import { TimePicker } from "@plumbago/ui/time-picker"

export default function TimePickerTwelveHour() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <span className="ml-1 text-footnote font-medium text-ink-2">Pickup time</span>
      <TimePicker aria-label="Pickup time" locale="en-US" defaultValue="18:15" />
    </div>
  )
}

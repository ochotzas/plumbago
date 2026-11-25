import { TimePicker } from "@plumbago/ui/time-picker"

export default function TimePickerWithAFootnote() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <span className="ml-1 text-footnote font-medium text-ink-2">Kitchen closes</span>
      <TimePicker aria-label="Kitchen closes" defaultValue="22:30" footnote="Last orders 30 min before" />
    </div>
  )
}

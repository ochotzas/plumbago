import { Island } from "@plumbago/ui/island"
import { TimePicker } from "@plumbago/ui/time-picker"

export default function TimePickerInsideAnIsland() {
  return (
    <Island className="flex w-full max-w-md items-center justify-between gap-4">
      <span className="text-body font-medium">Opens at</span>
      <TimePicker aria-label="Opens at" defaultValue="11:30" className="w-36" />
    </Island>
  )
}

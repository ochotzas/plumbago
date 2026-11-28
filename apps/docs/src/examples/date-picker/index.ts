import { CalendarDays } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = CalendarDays

export const aliases = ["calendar", "date", "datepicker", "date range"]

export const usage = `import { DatePicker } from "@plumbago/ui/date-picker"

<DatePicker placeholder="Pick a date" onValueChange={(date) => console.log(date)} />`

export const examples = ["demo", "calendar", "range", "unavailable-days", "with-a-label"]

export const notes: ExampleNote[] = [
  { example: "calendar", text: "PageDown moves a month, shift adds a year", pointsTo: '[data-slot="calendar-day"][data-selected]', align: "end" },
  { example: "range", text: "pick a start, then hover: the band follows", pointsTo: '[data-slot="date-picker-trigger"]', align: "start" },
]

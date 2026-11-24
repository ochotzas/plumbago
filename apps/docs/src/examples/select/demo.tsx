import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@plumbago/ui/select"

const repeats = {
  never: "Never",
  daily: "Every day",
  weekdays: "Weekdays",
  weekly: "Every week",
  monthly: "Every month",
}

export default function SelectDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Select items={repeats} defaultValue="weekdays">
        <SelectLabel>Repeat</SelectLabel>
        <SelectTrigger />
        <SelectContent>
          {Object.entries(repeats).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

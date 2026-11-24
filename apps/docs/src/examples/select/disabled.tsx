import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@plumbago/ui/select"

export default function SelectDisabled() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Select items={{ sunday: "Sunday" }} defaultValue="sunday" disabled>
        <SelectLabel>Closed on</SelectLabel>
        <SelectTrigger />
        <SelectContent>
          <SelectItem value="sunday">Sunday</SelectItem>
        </SelectContent>
      </Select>
      <p className="ml-1 text-footnote font-medium text-ink-2">Set by the owner of Casa Verde.</p>
    </div>
  )
}

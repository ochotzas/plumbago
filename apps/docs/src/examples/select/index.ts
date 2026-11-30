import { ChevronsUpDown } from "lucide-react"

export const icon = ChevronsUpDown

export const aliases = ["dropdown", "picker"]

export const usage = `import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@plumbago/ui/select"

<Select items={{ daily: "Every day", weekly: "Every week" }} defaultValue="daily">
  <SelectLabel>Repeat</SelectLabel>
  <SelectTrigger />
  <SelectContent>
    <SelectItem value="daily">Every day</SelectItem>
    <SelectItem value="weekly">Every week</SelectItem>
  </SelectContent>
</Select>`

export const examples = ["demo", "groups", "pop-up-button", "in-a-settings-row", "disabled"]

export const titles = { "pop-up-button": "Pop-up button" }

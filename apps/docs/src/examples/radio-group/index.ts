import { CircleDot } from "lucide-react"

export const icon = CircleDot

export const aliases = ["radio", "option list", "choice"]

export const usage = `import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

<span id="service-label">Service</span>
<RadioGroup defaultValue="table" aria-labelledby="service-label">
  <label className="flex items-center gap-3">
    <Radio value="table" />
    Table service
  </label>
  <label className="flex items-center gap-3">
    <Radio value="counter" />
    Order at the counter
  </label>
</RadioGroup>`

export const examples = ["demo", "option-list", "disabled"]

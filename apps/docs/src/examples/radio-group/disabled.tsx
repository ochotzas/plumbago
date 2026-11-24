import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

export default function RadioGroupDisabled() {
  return (
    <RadioGroup defaultValue="weekly" aria-label="Payouts">
      <label className="flex h-11 items-center gap-3">
        <Radio value="daily" disabled />
        Daily payouts
      </label>
      <label className="flex h-11 items-center gap-3">
        <Radio value="weekly" />
        Weekly payouts
      </label>
    </RadioGroup>
  )
}

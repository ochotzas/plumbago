import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

export default function RadioGroupDisabled() {
  return (
    <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
      <div className="flex max-w-60 flex-col gap-2">
        <span id="payouts-label" className="text-footnote font-semibold text-ink-2">
          Payouts
        </span>
        <RadioGroup defaultValue="weekly" aria-labelledby="payouts-label">
          <label className="flex h-11 items-center gap-3 has-data-disabled:text-ink-3">
            <Radio value="daily" disabled aria-describedby="daily-note" />
            Daily
          </label>
          <label className="flex h-11 cursor-pointer items-center gap-3">
            <Radio value="weekly" />
            Weekly
          </label>
        </RadioGroup>
        <p id="daily-note" className="text-footnote text-ink-2">
          Daily payouts need a verified bank account.
        </p>
      </div>
      <div className="flex max-w-60 flex-col gap-2">
        <span id="printer-label" className="text-footnote font-semibold text-ink-2">
          Kitchen printer
        </span>
        <RadioGroup defaultValue="grill" disabled aria-labelledby="printer-label">
          <label className="flex h-11 items-center gap-3 has-data-disabled:text-ink-3">
            <Radio value="grill" />
            Grill station
          </label>
          <label className="flex h-11 items-center gap-3 has-data-disabled:text-ink-3">
            <Radio value="pastry" />
            Pastry station
          </label>
        </RadioGroup>
        <p className="text-footnote text-ink-2">The printer is offline.</p>
      </div>
    </div>
  )
}

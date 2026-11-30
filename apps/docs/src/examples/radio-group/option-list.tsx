import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

const tipping = [
  { value: "off", title: "No tips", description: "Guests aren't asked to tip." },
  { value: "suggested", title: "Suggested amounts", description: "10, 12 or 15 percent, shown on the card reader." },
  { value: "custom", title: "Any amount", description: "Guests type what they want to leave." },
]

export default function RadioGroupOptionList() {
  return (
    <RadioGroup defaultValue="suggested" aria-label="Tipping" className="w-full max-w-md gap-0">
      <Island variant="list">
        {tipping.map((option) => (
          <ListRow key={option.value} render={<label />} className="min-h-16 has-focus-visible:inset-ring-2 has-focus-visible:inset-ring-accent">
            <ListRowText>
              <ListRowTitle>{option.title}</ListRowTitle>
              <ListRowSubtitle>{option.description}</ListRowSubtitle>
            </ListRowText>
            <Radio variant="check" value={option.value} className="focus-visible:outline-none" />
          </ListRow>
        ))}
      </Island>
    </RadioGroup>
  )
}

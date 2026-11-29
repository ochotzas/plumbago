import { Form } from "@base-ui/react/form"
import { Button } from "@plumbago/ui/button"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { Input } from "@plumbago/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@plumbago/ui/select"
import { useState } from "react"

const partySizes = { "2": "2 guests", "3": "3 guests", "4": "4 guests", "5": "5 guests", "6": "6 guests" }

export default function FieldForm() {
  const [attempt, setAttempt] = useState(0)
  const [booked, setBooked] = useState<string | null>(null)

  return (
    <Form
      className="flex w-full max-w-80 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setBooked(`Table for ${data.get("guests")} booked for ${data.get("name")}.`)
      }}
    >
      <FieldRoot name="name" shakeKey={attempt}>
        <FieldLabel>Name</FieldLabel>
        <Input required placeholder="Marta Rossi" autoComplete="name" />
        <FieldError match="valueMissing">Enter the name for the booking.</FieldError>
      </FieldRoot>
      <FieldRoot name="phone" shakeKey={attempt}>
        <FieldLabel>Phone</FieldLabel>
        <Input required type="tel" pattern="[+0-9 ]{7,}" placeholder="+39 333 123 4567" autoComplete="tel" />
        <FieldDescription>We text if the table is ready early.</FieldDescription>
        <FieldError match="valueMissing">Enter a phone number.</FieldError>
        <FieldError match="patternMismatch">Use digits, spaces and an optional +.</FieldError>
      </FieldRoot>
      <FieldRoot name="guests">
        <FieldLabel>Party size</FieldLabel>
        <Select items={partySizes} defaultValue="2" name="guests">
          <SelectTrigger />
          <SelectContent>
            {Object.entries(partySizes).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FieldRoot>
      <Button type="submit" size="lg" className="mt-2 w-full" onClick={() => setAttempt((count) => count + 1)}>
        Book table
      </Button>
      {booked && (
        <p
          key={booked}
          className="text-center text-footnote text-ink-2 transition-[opacity,filter] duration-spring ease-spring starting:opacity-0 motion-safe:starting:blur-[4px]"
        >
          {booked}
        </p>
      )}
    </Form>
  )
}

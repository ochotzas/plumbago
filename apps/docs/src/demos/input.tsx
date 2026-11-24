import { SearchInput, TextField } from "@plumbago/ui/input"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 30

export default function InputDemo() {
  return (
    <Stages>
      <Stage label="On the page">
        <TextField
          label="Dish name"
          placeholder="Slow-roasted lamb shoulder"
          defaultValue="Smoked aubergine"
          description="Shown on the menu and on printed tickets."
        />
        <TextField label="Price" placeholder="0.00" inputMode="decimal" error="Enter a price, like 14.50." />
        <TextField label="Kitchen station" defaultValue="Grill" disabled />
        <SearchInput placeholder="Search dishes" aria-label="Search dishes" />
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <TextField label="Table name" placeholder="Window 4" description="Guests see this when they scan the QR code." />
        <TextField label="Seats" type="number" defaultValue="12" error="This table seats 8 at most." />
        <TextField label="Allergen note" defaultValue="Contains sesame" disabled />
        <SearchInput placeholder="Search guests" aria-label="Search guests" />
      </Stage>
    </Stages>
  )
}

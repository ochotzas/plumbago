import { TextField } from "@plumbago/ui/input"

export default function InputWithDescription() {
  return (
    <div className="w-full max-w-sm">
      <TextField label="Dish name" defaultValue="Smoked aubergine" description="Shown on the menu and on printed tickets." />
    </div>
  )
}

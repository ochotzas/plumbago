import { Checkbox } from "@plumbago/ui/checkbox"

export default function CheckboxDemo() {
  return (
    <label className="flex items-center gap-3 font-medium">
      <Checkbox defaultChecked />
      Print a kitchen ticket
    </label>
  )
}

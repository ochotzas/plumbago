import { Checkbox } from "@plumbago/ui/checkbox"

export default function CheckboxDisabled() {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex h-11 items-center gap-3">
        <Checkbox disabled />
        Tips on receipts
      </label>
      <label className="flex h-11 items-center gap-3">
        <Checkbox defaultChecked disabled />
        Service charge
      </label>
    </div>
  )
}

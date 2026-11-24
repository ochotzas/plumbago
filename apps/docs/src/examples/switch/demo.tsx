import { Switch } from "@plumbago/ui/switch"

export default function SwitchDemo() {
  return (
    <label className="flex items-center gap-4 font-medium">
      <Switch defaultChecked />
      Accept online orders
    </label>
  )
}

import { Switch } from "@plumbago/ui/switch"

export default function SwitchDisabled() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Switch aria-label="Archived" disabled />
      <Switch aria-label="Locked on" defaultChecked disabled />
    </div>
  )
}

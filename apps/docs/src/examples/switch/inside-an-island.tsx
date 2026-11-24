import { Island } from "@plumbago/ui/island"
import { Switch } from "@plumbago/ui/switch"

export default function SwitchInsideAnIsland() {
  return (
    <Island className="flex flex-wrap items-center justify-center gap-6">
      <Switch aria-label="Notify the kitchen" defaultChecked />
      <Switch aria-label="Notify the bar" />
      <Switch aria-label="Notify the host" disabled />
    </Island>
  )
}

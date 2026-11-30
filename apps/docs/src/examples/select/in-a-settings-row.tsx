import { Island, IslandLabel } from "@plumbago/ui/island"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@plumbago/ui/select"

const slots = { 15: "Every 15 min", 30: "Every 30 min", 60: "Every hour" }
const turns = { 75: "75 min", 90: "90 min", 120: "2 hours" }

export default function SelectInASettingsRow() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Bookings</IslandLabel>
      <Island variant="list">
        <Select variant="row" items={slots} defaultValue="15">
          <SelectTrigger title="Reservations" />
          <SelectContent>
            {Object.entries(slots).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select variant="row" items={turns} defaultValue="90">
          <SelectTrigger title="Table turn" />
          <SelectContent>
            {Object.entries(turns).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Island>
    </div>
  )
}

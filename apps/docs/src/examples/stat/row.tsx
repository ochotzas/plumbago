import { Island } from "@plumbago/ui/island"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"

const stats = [
  { value: 128, label: "orders today" },
  { value: 14, label: "min average wait" },
  { value: 6, label: "tables free" },
]

export default function StatRow() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <Island key={stat.label}>
          <Stat>
            <StatValue>{stat.value}</StatValue>
            <StatLabel>{stat.label}</StatLabel>
          </Stat>
        </Island>
      ))}
    </div>
  )
}

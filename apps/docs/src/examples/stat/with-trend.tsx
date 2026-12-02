import { Island } from "@plumbago/ui/island"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"

export default function StatWithTrend() {
  return (
    <Island className="w-full max-w-xs">
      <Stat>
        <StatValue>€8,420</StatValue>
        <StatLabel>taken this week</StatLabel>
        <span className="basis-full text-footnote font-semibold text-success">+12% on last week</span>
      </Stat>
    </Island>
  )
}

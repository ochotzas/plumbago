import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"
import { Progress } from "@plumbago/ui/progress"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { useState } from "react"

export default function StatDemo() {
  const [done, setDone] = useState(3)

  return (
    <Island className="flex w-full max-w-xs flex-col gap-4">
      <Stat>
        <StatValue>{done}</StatValue>
        <StatLabel>of 7 done</StatLabel>
        <Progress value={done} max={7} aria-label="Tasks done" />
      </Stat>
      <Button variant="secondary" onClick={() => setDone(done === 7 ? 0 : done + 1)}>
        <BlurSwap text={done === 7 ? "Start over" : "Mark one done"} align="center" />
      </Button>
    </Island>
  )
}

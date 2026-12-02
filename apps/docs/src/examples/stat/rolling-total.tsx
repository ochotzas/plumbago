import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { useState } from "react"

function partySize() {
  return 2 + Math.floor(Math.random() * 5)
}

export default function StatRollingTotal() {
  const [covers, setCovers] = useState(9993)

  return (
    <Island className="flex w-full max-w-xs flex-col gap-4">
      <Stat>
        <StatValue>{covers.toLocaleString("en-US")}</StatValue>
        <StatLabel>covers this month</StatLabel>
      </Stat>
      <Button variant="secondary" onClick={() => setCovers(covers + partySize())}>
        Seat a table
      </Button>
    </Island>
  )
}

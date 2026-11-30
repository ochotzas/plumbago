import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"
import { Progress, ProgressLabel } from "@plumbago/ui/progress"
import { useCallback, useEffect, useRef, useState } from "react"

const ORDERS = 120

function syncLabel(synced: number | null) {
  if (synced === null) return "Syncing tonight's orders…"
  if (synced === ORDERS) return `All ${ORDERS} orders synced`
  return `${synced} of ${ORDERS} orders synced`
}

export default function ProgressIndeterminate() {
  const [synced, setSynced] = useState<number | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const sync = useCallback(() => {
    setSynced(null)
    const steps = [0, 18, 42, 42, 77, 96, 120]
    timers.current = steps.map((count, index) => setTimeout(() => setSynced(count), 1800 + index * 500))
  }, [])

  useEffect(() => {
    sync()
    return () => timers.current.forEach(clearTimeout)
  }, [sync])

  return (
    <Island className="flex w-full max-w-xs flex-col gap-4">
      <Progress value={synced} max={ORDERS}>
        <ProgressLabel>
          <BlurSwap text={syncLabel(synced)} className="tabular-nums" />
        </ProgressLabel>
      </Progress>
      <Button variant="secondary" size="sm" className="self-start" disabled={synced !== ORDERS} onClick={sync}>
        Sync again
      </Button>
    </Island>
  )
}

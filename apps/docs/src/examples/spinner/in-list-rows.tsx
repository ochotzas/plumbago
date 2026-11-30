import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Spinner } from "@plumbago/ui/spinner"
import { useEffect, useState } from "react"

const tasks = [
  { title: "Order flour and butter", syncFor: 1600 },
  { title: "Call the fish supplier", syncFor: 2600 },
  { title: "Book the pest inspection", syncFor: 0 },
]

export default function SpinnerInListRows() {
  const [synced, setSynced] = useState(() => tasks.map((task) => task.syncFor === 0))

  useEffect(() => {
    const timers = tasks.map((task, index) => setTimeout(() => setSynced((current) => current.map((done, at) => (at === index ? true : done))), task.syncFor))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <Island variant="list" className="w-full max-w-md">
      {tasks.map((task, index) => (
        <ListRow key={task.title}>
          <ListRowText>
            <ListRowTitle>{task.title}</ListRowTitle>
            <ListRowSubtitle>
              <BlurSwap text={synced[index] ? "Synced" : "Syncing…"} />
            </ListRowSubtitle>
          </ListRowText>
          <Spinner label={`Syncing ${task.title}`} active={!synced[index]} />
        </ListRow>
      ))}
    </Island>
  )
}

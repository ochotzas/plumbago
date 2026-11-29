import { Button } from "@plumbago/ui/button"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"
import { useState } from "react"

const order = [
  { dish: "Burrata with peaches", count: 2 },
  { dish: "Slow-roasted lamb", count: 1 },
  { dish: "Fig tart", count: 2 },
]

const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" })

export default function MorphButtonStaysSent() {
  const [status, setStatus] = useState<MorphButtonStatus>("idle")
  const [sentAt, setSentAt] = useState("")

  function send() {
    setStatus("working")
    window.setTimeout(() => {
      setSentAt(clock.format(new Date()))
      setStatus("done")
    }, 1400)
  }

  const sent = status === "done"

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Island variant="list">
        {order.map((item) => (
          <ListRow key={item.dish}>
            <ListRowText>
              <ListRowTitle>{item.dish}</ListRowTitle>
            </ListRowText>
            <ListRowValue>×{item.count}</ListRowValue>
          </ListRow>
        ))}
      </Island>
      <MorphButton fullWidth status={status} disabled={sent} workingLabel="Sending to kitchen…" doneLabel={`Sent ${sentAt}`} onClick={send}>
        Send to kitchen
      </MorphButton>
      {sent && (
        <Button
          variant="plain"
          size="sm"
          className="self-center transition-[opacity,filter] duration-spring ease-spring starting:opacity-0 motion-safe:starting:blur-[4px]"
          onClick={() => setStatus("idle")}
        >
          Start a new order
        </Button>
      )}
    </div>
  )
}

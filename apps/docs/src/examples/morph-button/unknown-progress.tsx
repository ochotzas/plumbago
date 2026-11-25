import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"
import { useState } from "react"

export default function MorphButtonUnknownProgress() {
  const [status, setStatus] = useState<MorphButtonStatus>("idle")

  function sendOrder() {
    setStatus("working")
    window.setTimeout(() => setStatus("done"), 2200)
  }

  return (
    <MorphButton status={status} workingLabel="Sending…" doneLabel="Sent" onClick={sendOrder} onDoneComplete={() => setStatus("idle")}>
      Send order to supplier
    </MorphButton>
  )
}

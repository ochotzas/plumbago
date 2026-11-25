import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"
import { useState } from "react"

export default function MorphButtonError() {
  const [status, setStatus] = useState<MorphButtonStatus>("idle")
  const [attempts, setAttempts] = useState(0)

  function sendOrder() {
    setStatus("working")
    window.setTimeout(() => {
      setAttempts((count) => count + 1)
      setStatus(attempts === 0 ? "error" : "done")
    }, 1600)
  }

  return (
    <MorphButton
      status={status}
      workingLabel="Sending…"
      doneLabel="Sent"
      error="Couldn't reach the supplier. Try again."
      onClick={sendOrder}
      onDoneComplete={() => {
        setAttempts(0)
        setStatus("idle")
      }}
    >
      Send order to supplier
    </MorphButton>
  )
}

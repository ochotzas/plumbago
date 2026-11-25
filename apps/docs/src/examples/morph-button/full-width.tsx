import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"
import { useState } from "react"

export default function MorphButtonFullWidth() {
  const [status, setStatus] = useState<MorphButtonStatus>("idle")

  function saveTasks() {
    setStatus("working")
    window.setTimeout(() => setStatus("done"), 1800)
  }

  return (
    <div className="w-full max-w-sm">
      <MorphButton fullWidth status={status} workingLabel="Saving…" doneLabel="Saved" onClick={saveTasks} onDoneComplete={() => setStatus("idle")}>
        Save 3 tasks
      </MorphButton>
    </div>
  )
}

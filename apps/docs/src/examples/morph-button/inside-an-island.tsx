import { Island } from "@plumbago/ui/island"
import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"
import { useState } from "react"

export default function MorphButtonInsideAnIsland() {
  const [status, setStatus] = useState<MorphButtonStatus>("idle")

  function publish() {
    setStatus("working")
    window.setTimeout(() => setStatus("done"), 1800)
  }

  return (
    <Island className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">Autumn menu</h3>
        <p className="text-footnote text-ink-2">14 dishes, last edited today at 9:40.</p>
      </div>
      <MorphButton fullWidth status={status} workingLabel="Publishing…" doneLabel="Live" onClick={publish} onDoneComplete={() => setStatus("idle")}>
        Publish
      </MorphButton>
    </Island>
  )
}

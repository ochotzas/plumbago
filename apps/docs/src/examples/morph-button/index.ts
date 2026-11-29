import { Blend } from "lucide-react"

export const icon = Blend

export const usage = `import { MorphButton } from "@plumbago/ui/morph-button"

<MorphButton
  status={status}
  progress={progress}
  workingLabel="Publishing…"
  doneLabel="Live"
  error={error}
  onClick={publish}
  onDoneComplete={() => setStatus("idle")}
>
  Publish
</MorphButton>`

export const examples = ["demo", "states", "stays-sent", "unknown-progress", "error", "full-width", "inside-an-island"]

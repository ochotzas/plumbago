import { Rocket } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Rocket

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

export const examples = ["demo", "unknown-progress", "error", "full-width", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "while it works, the button shrinks to a ring", pointsTo: '[data-slot="morph-button-trigger"]', align: "start" },
  { example: "error", text: "when it fails, it shakes once and says why", pointsTo: '[data-slot="morph-button-trigger"]', align: "end" },
]

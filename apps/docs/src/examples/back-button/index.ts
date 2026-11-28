import { ChevronLeft } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ChevronLeft

export const aliases = ["back", "breadcrumb"]

export const usage = `import { BackButton } from "@plumbago/ui/back-button"

<BackButton onClick={() => history.back()}>Lists</BackButton>`

export const examples = ["demo", "as-a-link", "default-title", "above-a-list"]

export const notes: ExampleNote[] = [
  { example: "default-title", text: "say nothing and it reads Back", pointsTo: '[data-slot="back-button"]', align: "start" },
  { example: "default-title", text: "pulled 16px left, so the chevron lines up with the content", pointsTo: '[data-slot="back-button"]', align: "end" },
]

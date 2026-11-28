import { LoaderCircle } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = LoaderCircle

export const aliases = ["loading", "busy", "wait"]

export const usage = `import { Spinner } from "@plumbago/ui/spinner"

<Spinner label="Saving" />`

export const examples = ["demo", "with-label", "in-list-rows"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "one arc, 900ms a turn. reduced motion slows it down", pointsTo: '[data-slot="spinner"]', align: "start" },
  { example: "in-list-rows", text: "it sits at the row's right edge, text stays put", pointsTo: '[data-slot="spinner"]', align: "end" },
]

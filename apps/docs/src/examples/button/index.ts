import { RectangleHorizontal } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = RectangleHorizontal

export const usage = `import { Button } from "@plumbago/ui/button"

<Button>Save changes</Button>`

export const examples = ["demo", "variants", "sizes", "with-icon", "icon-only", "loading", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "press and hold. it sinks to 96%, then springs back", pointsTo: '[data-slot="button"]', align: "start" },
  { example: "loading", text: "the width stays put, so nothing jumps", pointsTo: '[data-slot="button"]', align: "end" },
]

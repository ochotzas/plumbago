import { SquareDashed } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = SquareDashed

export const aliases = ["scroll area", "scroll shadow", "scroll edge", "overflow", "fade"]

export const usage = `import { ScrollFade } from "@plumbago/ui/scroll-fade"

<ScrollFade className="h-72">
  {children}
</ScrollFade>`

export const examples = ["demo", "on-the-page", "horizontal"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "only the edge with more behind it fades in", pointsTo: '[data-slot="scroll-fade-edge"]:last-child', align: "end" },
  { example: "horizontal", text: "sideways too. only the right edge fades at first", pointsTo: '[data-slot="scroll-fade-edge"]:last-child', align: "end" },
]

import { Expand } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Expand

export const aliases = ["zoom", "expand", "open card", "hero transition", "shared element", "detail screen"]

export const usage = `import { ZoomOpen, ZoomOpenCard, ZoomOpenCardImage, ZoomOpenContent, ZoomOpenHeaderImage, ZoomOpenScreen, ZoomOpenTitle } from "@plumbago/ui/zoom-open"

<ZoomOpen>
  <ZoomOpenCard>
    <ZoomOpenCardImage className="bg-cat-sage-tint" />
    <span className="block p-4 font-medium">Wild mushroom risotto</span>
  </ZoomOpenCard>
  <ZoomOpenScreen>
    <ZoomOpenHeaderImage className="bg-cat-sage-tint" />
    <ZoomOpenContent>
      <ZoomOpenTitle>Wild mushroom risotto</ZoomOpenTitle>
    </ZoomOpenContent>
  </ZoomOpenScreen>
</ZoomOpen>`

export const examples = ["demo", "without-image"]

export const notes: ExampleNote[] = [
  {
    example: "demo",
    text: "tap a card. it grows into the screen",
    pointsTo: '[data-slot="zoom-open-card"]:last-child [data-slot="zoom-open-card-image"]',
    align: "end",
  },
  { example: "without-image", text: "swipe in from the left edge to go back", pointsTo: '[data-slot="zoom-open-card"]', align: "end" },
]

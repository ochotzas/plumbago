import { SlidersHorizontal } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = SlidersHorizontal

export const aliases = ["range", "scrubber"]

export const usage = `import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

<Slider defaultValue={3} max={5} step={1}>
  <SliderLabel>Spice level</SliderLabel>
  <SliderValue />
</Slider>`

export const examples = ["demo", "in-a-settings-row", "range", "disabled"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "the thumb is 28, with 10 more of hit area around it", pointsTo: '[data-slot="slider-thumb"]', align: "end" },
  { example: "range", text: "two thumbs on one rail, each with its own label", pointsTo: '[data-slot="slider-thumb"]', align: "start" },
]

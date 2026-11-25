import { SlidersHorizontal } from "lucide-react"

export const icon = SlidersHorizontal

export const aliases = ["range", "scrubber"]

export const usage = `import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

<Slider defaultValue={3} max={5} step={1}>
  <SliderLabel>Spice level</SliderLabel>
  <SliderValue />
</Slider>`

export const examples = ["demo", "in-a-settings-row", "range", "disabled"]

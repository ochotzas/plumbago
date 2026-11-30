import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

const levels = ["None", "Mild", "Medium", "Hot", "Very hot", "Fire"]

export default function SliderDemo() {
  return (
    <Slider defaultValue={3} min={0} max={5} step={1} getAriaValueText={(_, value) => levels[value] ?? ""} className="max-w-sm">
      <SliderLabel>Spice level</SliderLabel>
      <SliderValue className="min-w-16">{(_, values) => <BlurSwap text={levels[values[0] ?? 0] ?? ""} className="justify-items-end" />}</SliderValue>
    </Slider>
  )
}

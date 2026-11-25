import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

export default function SliderDemo() {
  return (
    <Slider defaultValue={3} min={0} max={5} step={1} className="max-w-sm">
      <SliderLabel>Spice level</SliderLabel>
      <SliderValue />
    </Slider>
  )
}

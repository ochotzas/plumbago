import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

export default function SliderDisabled() {
  return (
    <Slider defaultValue={2} min={0} max={5} step={1} disabled className="max-w-sm">
      <SliderLabel>Spice level</SliderLabel>
      <SliderValue />
    </Slider>
  )
}

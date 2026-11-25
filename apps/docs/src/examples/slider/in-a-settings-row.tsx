import { Island } from "@plumbago/ui/island"
import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

export default function SliderInASettingsRow() {
  return (
    <Island className="w-full max-w-md">
      <Slider defaultValue={20} min={5} max={60} step={5}>
        <SliderLabel>Prep time</SliderLabel>
        <SliderValue>{(formatted) => `${formatted[0]} min`}</SliderValue>
      </Slider>
    </Island>
  )
}

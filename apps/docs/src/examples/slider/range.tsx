import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"

const euro = new Intl.NumberFormat("en", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

export default function SliderRange() {
  return (
    <Slider defaultValue={[10, 40]} min={0} max={60} step={5} thumbLabels={["Lowest price", "Highest price"]} className="max-w-sm">
      <SliderLabel>Price</SliderLabel>
      <SliderValue>{(_, values) => values.map((price) => euro.format(price)).join(" – ")}</SliderValue>
    </Slider>
  )
}

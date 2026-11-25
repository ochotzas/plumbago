import { Island } from "@plumbago/ui/island"
import { Slider } from "@plumbago/ui/slider"

export default function SliderInsideAnIsland() {
  return (
    <Island className="w-full max-w-md">
      <Slider />
    </Island>
  )
}

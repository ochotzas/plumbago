import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { Island } from "@plumbago/ui/island"

export default function ChipInsideAnIsland() {
  return (
    <Island className="flex w-full max-w-md flex-col gap-3">
      <h3 className="font-semibold">Dietary needs</h3>
      <ChipGroup defaultValue={["Vegan"]} aria-label="Dietary needs">
        <Chip value="Vegan">Vegan</Chip>
        <Chip value="Nut free">Nut free</Chip>
        <Chip value="Halal">Halal</Chip>
      </ChipGroup>
    </Island>
  )
}

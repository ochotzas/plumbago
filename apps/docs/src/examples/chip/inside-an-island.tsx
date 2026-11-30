import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { Island } from "@plumbago/ui/island"

export default function ChipInsideAnIsland() {
  return (
    <Island className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-headline font-semibold text-ink">Dietary needs</h3>
        <p className="text-footnote text-ink-2">Pick all that apply to this table.</p>
      </div>
      <ChipGroup scroll multiple defaultValue={["Vegan", "Nut free"]} aria-label="Dietary needs">
        <Chip value="Vegan">Vegan</Chip>
        <Chip value="Nut free">Nut free</Chip>
        <Chip value="Halal">Halal</Chip>
        <Chip value="Gluten free">Gluten free</Chip>
      </ChipGroup>
    </Island>
  )
}

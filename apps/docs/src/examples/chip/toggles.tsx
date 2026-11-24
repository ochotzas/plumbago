import { Chip } from "@plumbago/ui/chip"

export default function ChipToggles() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Chip defaultPressed>Vegetarian</Chip>
      <Chip>Spicy</Chip>
      <Chip disabled>Gluten free</Chip>
    </div>
  )
}

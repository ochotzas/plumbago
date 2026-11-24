import { Chip } from "@plumbago/ui/chip"
import { Flame, Leaf } from "lucide-react"

export default function ChipWithIcon() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Chip defaultPressed>
        <Leaf strokeWidth={1.75} aria-hidden="true" />
        Vegetarian
      </Chip>
      <Chip>
        <Flame strokeWidth={1.75} aria-hidden="true" />
        Spicy
      </Chip>
    </div>
  )
}

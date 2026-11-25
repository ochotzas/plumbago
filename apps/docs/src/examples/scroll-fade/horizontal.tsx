import { Chip } from "@plumbago/ui/chip"
import { ScrollFade } from "@plumbago/ui/scroll-fade"

const filters = ["All", "Starters", "Pasta", "Mains", "Sides", "Desserts", "Wine", "Cocktails", "Coffee", "Specials"]

export default function ScrollFadeHorizontal() {
  return (
    <ScrollFade orientation="horizontal" className="w-full max-w-md">
      <div className="flex items-center gap-2 py-2">
        {filters.map((filter) => (
          <Chip key={filter}>{filter}</Chip>
        ))}
      </div>
    </ScrollFade>
  )
}

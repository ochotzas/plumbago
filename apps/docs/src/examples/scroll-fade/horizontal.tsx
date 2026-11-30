import { Chip } from "@plumbago/ui/chip"
import { ScrollFade } from "@plumbago/ui/scroll-fade"

const pairings = [
  "Chablis with the oysters",
  "Barolo with the lamb",
  "Sancerre with the goat cheese",
  "Rioja with the chorizo",
  "Sauternes with the tarte tatin",
  "Port with the stilton",
]

export default function ScrollFadeHorizontal() {
  return (
    <ScrollFade orientation="horizontal" scrollbar={false} className="w-full max-w-md">
      <div className="flex items-center gap-2 py-2">
        {pairings.map((pairing) => (
          <Chip key={pairing}>{pairing}</Chip>
        ))}
      </div>
    </ScrollFade>
  )
}

import { Tag } from "@plumbago/ui/tag"
import { useState } from "react"

const initialDiets = ["Vegan", "Gluten free", "Nut free", "Halal"]

export default function TagRemovable() {
  const [diets, setDiets] = useState(initialDiets)
  return (
    <div className="flex min-h-7 flex-wrap justify-center gap-2">
      {diets.map((diet) => (
        <Tag key={diet} variant="sage" onRemove={() => setDiets(diets.filter((item) => item !== diet))}>
          {diet}
        </Tag>
      ))}
      {diets.length === 0 && (
        <button type="button" className="text-footnote font-semibold text-ink-2" onClick={() => setDiets(initialDiets)}>
          Reset tags
        </button>
      )}
    </div>
  )
}

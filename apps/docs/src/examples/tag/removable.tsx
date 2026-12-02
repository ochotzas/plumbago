import { Button } from "@plumbago/ui/button"
import { Tag } from "@plumbago/ui/tag"
import { useState } from "react"

const initialDiets = ["Vegan", "Gluten free", "Nut free", "Halal"]

export default function TagRemovable() {
  const [diets, setDiets] = useState(initialDiets)

  return (
    <div className="flex min-h-11 flex-wrap items-center justify-center gap-2">
      {diets.map((diet) => (
        <Tag key={diet} variant="sage" onRemove={() => setDiets((current) => current.filter((item) => item !== diet))}>
          {diet}
        </Tag>
      ))}
      {diets.length === 0 && (
        <Button variant="plain" size="sm" onClick={() => setDiets(initialDiets)}>
          Reset diets
        </Button>
      )}
    </div>
  )
}

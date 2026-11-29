import { Button } from "@plumbago/ui/button"
import { Input } from "@plumbago/ui/input"
import { useState } from "react"

export default function InputWithAButton() {
  const [dish, setDish] = useState("")
  const [added, setAdded] = useState<string[]>([])

  return (
    <form
      className="flex w-full max-w-80 flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (dish.trim() === "") return
        setAdded((list) => [dish.trim(), ...list])
        setDish("")
      }}
    >
      <div className="flex gap-2">
        <Input aria-label="Dish name" placeholder="Add a dish" value={dish} onChange={(event) => setDish(event.target.value)} />
        <Button type="submit" variant="secondary" disabled={dish.trim() === ""}>
          Add
        </Button>
      </div>
      {added.length > 0 && (
        <p
          key={added[0]}
          className="ml-1 text-footnote text-ink-2 transition-[opacity,filter] duration-spring ease-spring starting:opacity-0 motion-safe:starting:blur-[4px]"
        >
          Added {added[0]} to Specials.
        </p>
      )}
    </form>
  )
}

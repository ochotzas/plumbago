import { Button } from "@plumbago/ui/button"
import { TextareaField } from "@plumbago/ui/textarea"
import { useState } from "react"

export default function TextareaError() {
  const [allergens, setAllergens] = useState("")
  const [error, setError] = useState<string>()
  const [rejections, setRejections] = useState(0)

  return (
    <form
      noValidate
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (allergens.trim()) {
          setError(undefined)
          return
        }
        setError("List the allergens, or write “None”.")
        setRejections((count) => count + 1)
      }}
    >
      <TextareaField
        label="Allergens"
        placeholder="Sesame, nuts"
        value={allergens}
        error={error}
        shakeKey={rejections}
        onChange={(event) => {
          setAllergens(event.target.value)
          setError(undefined)
        }}
      />
      <Button type="submit">Save allergens</Button>
    </form>
  )
}

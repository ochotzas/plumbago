import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { useState } from "react"

export default function InputError() {
  const [price, setPrice] = useState("")
  const [error, setError] = useState<string>()
  const [rejections, setRejections] = useState(0)

  return (
    <form
      noValidate
      className="flex w-full max-w-80 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (/^\d+(\.\d{1,2})?$/.test(price)) {
          setError(undefined)
          return
        }
        setError("Enter a price, like 14.50.")
        setRejections((count) => count + 1)
      }}
    >
      <TextField
        label="Price"
        placeholder="14.50"
        prefix="€"
        inputMode="decimal"
        value={price}
        error={error}
        shakeKey={rejections}
        onChange={(event) => {
          setPrice(event.target.value)
          setError(undefined)
        }}
      />
      <Button type="submit">Save price</Button>
    </form>
  )
}

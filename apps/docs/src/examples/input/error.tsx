import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { useState } from "react"

export default function InputError() {
  const [price, setPrice] = useState("")
  const [error, setError] = useState<string>()

  return (
    <form
      noValidate
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setError(/^\d+(\.\d{1,2})?$/.test(price) ? undefined : "Enter a price, like 14.50.")
      }}
    >
      <TextField
        label="Price"
        placeholder="0.00"
        inputMode="decimal"
        value={price}
        error={error}
        onChange={(event) => {
          setPrice(event.target.value)
          setError(undefined)
        }}
      />
      <Button type="submit">Save price</Button>
    </form>
  )
}

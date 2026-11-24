import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { Popover, PopoverClose, PopoverContent, PopoverTitle, PopoverTrigger } from "@plumbago/ui/popover"
import { type FormEvent, useState } from "react"

export default function PopoverShortForm() {
  const [open, setOpen] = useState(false)
  const [covers, setCovers] = useState("4")
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setCovers(String(new FormData(event.currentTarget).get("covers")))
    setOpen(false)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="secondary" />}>{covers} guests</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Change party size</PopoverTitle>
        <form onSubmit={save} className="flex flex-col gap-4">
          <TextField label="Guests" name="covers" type="number" min={1} max={12} defaultValue={covers} />
          <div className="flex gap-2 *:flex-1">
            <PopoverClose render={<Button size="sm" variant="secondary" />}>Cancel</PopoverClose>
            <Button size="sm" type="submit">
              Save
            </Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}

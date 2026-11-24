import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetTrigger } from "@plumbago/ui/sheet"
import { type FormEvent, useState } from "react"

export default function SheetDemo() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("Burrata with blood orange")
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setName(String(new FormData(event.currentTarget).get("name")))
    setOpen(false)
  }
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-medium">{name}</p>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button />}>Edit dish</SheetTrigger>
        <SheetContent title="Edit dish" description="Changes show on the menu right away.">
          <form onSubmit={save} className="flex flex-col">
            <div className="flex flex-col gap-4">
              <TextField label="Name" name="name" defaultValue={name} required />
              <TextField label="Price (€)" name="price" defaultValue="14.50" inputMode="decimal" />
            </div>
            <SheetFooter>
              <Button type="submit">Save</Button>
              <SheetClose render={<Button variant="secondary" />}>Cancel</SheetClose>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  )
}

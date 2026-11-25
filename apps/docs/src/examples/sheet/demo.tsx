import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { Island, IslandLabel, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetPushBack, SheetTrigger } from "@plumbago/ui/sheet"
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
    <div className="w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <SheetPushBack className="flex h-[560px] flex-col gap-4 p-gutter pt-8">
        <h2 className="text-title2 font-semibold">Menu</h2>
        <div>
          <IslandLabel>Starters</IslandLabel>
          <Island variant="list">
            <ListRow>
              <ListRowText>
                <ListRowTitle>{name}</ListRowTitle>
              </ListRowText>
              <ListRowValue>€14.50</ListRowValue>
            </ListRow>
            <ListRow>
              <ListRowText>
                <ListRowTitle>Beef tartare</ListRowTitle>
              </ListRowText>
              <ListRowValue>€16.00</ListRowValue>
            </ListRow>
            <ListRow>
              <ListRowText>
                <ListRowTitle>Roasted beet salad</ListRowTitle>
              </ListRowText>
              <ListRowValue>€11.00</ListRowValue>
            </ListRow>
          </Island>
        </div>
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
      </SheetPushBack>
    </div>
  )
}

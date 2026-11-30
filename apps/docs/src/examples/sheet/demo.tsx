import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { Island, IslandLabel, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Sheet, SheetContent, SheetFooter, SheetPushBack, SheetTrigger } from "@plumbago/ui/sheet"
import { Switch } from "@plumbago/ui/switch"
import { type FormEvent, useState } from "react"

export default function SheetDemo() {
  const [open, setOpen] = useState(false)
  const [dish, setDish] = useState({ name: "Burrata with blood orange", price: "14.50", soldOut: false })
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setDish({
      name: String(form.get("name")),
      price: Number(String(form.get("price")).replace(",", ".")).toFixed(2),
      soldOut: form.get("soldOut") === "on",
    })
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
                <ListRowTitle>
                  <BlurSwap text={dish.name} />
                </ListRowTitle>
                <ListRowSubtitle>
                  <BlurSwap text={dish.soldOut ? "Sold out today" : "On the menu"} />
                </ListRowSubtitle>
              </ListRowText>
              <ListRowValue className="tabular-nums">
                <BlurSwap text={`€${dish.price}`} />
              </ListRowValue>
            </ListRow>
            <ListRow>
              <ListRowText>
                <ListRowTitle>Beef tartare</ListRowTitle>
                <ListRowSubtitle>On the menu</ListRowSubtitle>
              </ListRowText>
              <ListRowValue>€16.00</ListRowValue>
            </ListRow>
          </Island>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button />}>Edit dish</SheetTrigger>
          <SheetContent title="Edit dish" description="Changes show on the menu right away.">
            <form onSubmit={save} className="flex flex-col gap-4">
              <TextField label="Name" name="name" defaultValue={dish.name} required />
              <TextField label="Price (€)" name="price" defaultValue={dish.price} inputMode="decimal" pattern="[0-9]+([.,][0-9]{1,2})?" required />
              <Island variant="list">
                <ListRow render={<label />}>
                  <ListRowText>
                    <ListRowTitle>Sold out today</ListRowTitle>
                  </ListRowText>
                  <Switch name="soldOut" defaultChecked={dish.soldOut} />
                </ListRow>
              </Island>
              <SheetFooter className="mt-2">
                <Button type="submit" size="lg">
                  Save
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </SheetPushBack>
    </div>
  )
}

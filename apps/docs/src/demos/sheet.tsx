import { Button } from "@plumbago/ui/button"
import { ConfirmDialog, Sheet, SheetClose, SheetContent, SheetFooter, SheetTrigger } from "@plumbago/ui/sheet"
import { type FormEvent, useState } from "react"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 100

type Dish = { name: string; price: string; description: string }

const fieldClasses =
  "h-[52px] w-full rounded-md bg-fill-field px-4 text-body text-ink outline-none placeholder:text-ink-3 focus-visible:outline-none focus:shadow-[0_0_0_2px_var(--color-accent)]"

export default function SheetDemo() {
  const [dish, setDish] = useState<Dish>({ name: "Burrata with blood orange", price: "14.50", description: "Fennel, pistachio, basil oil" })
  const [deleted, setDeleted] = useState(false)
  return (
    <Stages>
      <Stage label="Edit in a sheet">
        <DishRow dish={dish} />
        <EditDishSheet dish={dish} onSave={setDish} />
        <p className="text-footnote text-ink-2">
          A bottom sheet on phones: drag it down or flick it away. From 640px it opens as a centered dialog. A sheet never opens on top of another sheet; go
          deeper inside it instead.
        </p>
      </Stage>
      <Stage label="Confirm before deleting" tone="surface">
        {deleted ? (
          <div className="flex items-center justify-between gap-3">
            <p className="text-body text-ink-2">Dish deleted</p>
            <Button variant="secondary" size="sm" onClick={() => setDeleted(false)}>
              Restore
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-body font-medium">Lamb shoulder, slow roasted</span>
              <span className="text-footnote text-ink-2 tabular-nums">€26.00 · Mains</span>
            </div>
            <ConfirmDialog
              trigger={
                <Button variant="destructive" size="sm">
                  Delete
                </Button>
              }
              title="Delete dish?"
              description="Lamb shoulder disappears from the menu and from today's orders."
              confirmLabel="Delete dish"
              onConfirm={() => setDeleted(true)}
            />
          </div>
        )}
      </Stage>
    </Stages>
  )
}

function DishRow({ dish }: { dish: Dish }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg bg-surface p-4">
      <span className="text-body font-medium">{dish.name}</span>
      <span className="text-footnote text-ink-2 tabular-nums">
        €{dish.price} · {dish.description}
      </span>
    </div>
  )
}

function EditDishSheet({ dish, onSave }: { dish: Dish; onSave: (dish: Dish) => void }) {
  const [open, setOpen] = useState(false)
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSave({ name: String(data.get("name")), price: String(data.get("price")), description: String(data.get("description")) })
    setOpen(false)
  }
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button className="w-full sm:w-fit" />}>Edit dish</SheetTrigger>
      <SheetContent title="Edit dish" description="Changes show on the menu right away.">
        <form onSubmit={save} className="flex flex-col">
          <div className="flex flex-col gap-4">
            <Field label="Name" name="name" defaultValue={dish.name} />
            <Field label="Price (€)" name="price" defaultValue={dish.price} inputMode="decimal" />
            <Field label="Description" name="description" defaultValue={dish.description} />
          </div>
          <SheetFooter>
            <Button type="submit">Save</Button>
            <SheetClose render={<Button variant="secondary" />}>Cancel</SheetClose>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}

function Field({ label, name, defaultValue, inputMode }: { label: string; name: string; defaultValue: string; inputMode?: "decimal" }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-footnote text-ink-2">{label}</span>
      <input name={name} defaultValue={defaultValue} inputMode={inputMode} required className={fieldClasses} />
    </label>
  )
}

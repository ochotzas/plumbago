import { PanelBottomOpen } from "lucide-react"

export const icon = PanelBottomOpen

export const aliases = ["dialog", "drawer", "modal", "alert dialog"]

export const usage = `import { Sheet, SheetContent, SheetHeader, SheetPhoto, SheetPushBack, SheetTitle, SheetTrigger } from "@plumbago/ui/sheet"

<Sheet>
  <SheetTrigger render={<Button />}>Edit dish</SheetTrigger>
  <SheetContent title="Edit dish" description="Changes show on the menu right away.">
    ...
  </SheetContent>
</Sheet>

<Sheet open={open} onOpenChange={setOpen} photoSource={rowElement}>
  <SheetContent>
    <SheetPhoto>
      <img src={dish.photo} alt={dish.name} />
    </SheetPhoto>
    <SheetHeader>
      <SheetTitle>{dish.name}</SheetTitle>
    </SheetHeader>
  </SheetContent>
</Sheet>

<SheetPushBack>
  <App />
</SheetPushBack>`

export const examples = ["demo", "photo-fly-in", "confirm-dialog"]

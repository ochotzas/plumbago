import { PanelBottom } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = PanelBottom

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

export const notes: ExampleNote[] = [
  { example: "demo", text: "on a phone, the page behind shrinks as it rises", pointsTo: '[data-slot="sheet-trigger"]', align: "end" },
  {
    example: "photo-fly-in",
    text: "tap a row. its photo flies up into the sheet",
    pointsTo: '[data-slot="list-row"]:last-child [data-slot="list-row-thumb"]',
    align: "start",
  },
]

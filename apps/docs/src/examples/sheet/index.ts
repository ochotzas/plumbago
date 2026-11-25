import { PanelBottom } from "lucide-react"

export const icon = PanelBottom

export const aliases = ["dialog", "drawer", "modal", "alert dialog"]

export const usage = `import { Sheet, SheetContent, SheetPushBack, SheetTrigger } from "@plumbago/ui/sheet"

<Sheet>
  <SheetTrigger render={<Button />}>Edit dish</SheetTrigger>
  <SheetContent title="Edit dish" description="Changes show on the menu right away.">
    ...
  </SheetContent>
</Sheet>

<SheetPushBack>
  <App />
</SheetPushBack>`

export const examples = ["demo", "confirm-dialog"]

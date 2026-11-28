import { MessageSquare } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = MessageSquare

export const aliases = ["sonner", "notification", "snackbar"]

export const usage = `import { Toaster, toast } from "@plumbago/ui/toast"

<Toaster />

toast("Saved")`

export const examples = ["demo", "error", "with-undo"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "press it. the toast leaves by itself after 2.5s", pointsTo: '[data-slot="button"]', align: "start" },
  { example: "with-undo", text: "remove one. Undo puts it back in the same place", pointsTo: 'li:last-child [data-slot="button"]', align: "end" },
]

import { LoaderCircle } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = LoaderCircle

export const aliases = ["loading", "placeholder", "shimmer"]

export const usage = `import { Skeleton } from "@plumbago/ui/skeleton"

<Skeleton className="h-4 w-40" />`

export const examples = ["demo", "list-rows"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "it pulses between 100% and 60%. it never spins", pointsTo: '[data-slot="skeleton"]', align: "start" },
  {
    example: "list-rows",
    text: "same shapes as the real rows, so nothing jumps",
    pointsTo: '[data-slot="list-row"]:last-child [data-slot="skeleton"]',
    align: "start",
  },
]

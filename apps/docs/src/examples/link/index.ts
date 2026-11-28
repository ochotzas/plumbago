import { Link } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Link

export const aliases = ["anchor", "href", "hyperlink"]

export const usage = `import { Link } from "@plumbago/ui/link"

<p>
  Read the <Link href="/allergens">allergen guide</Link> before you publish.
</p>`

export const examples = ["demo", "inside-an-island", "link-vs-plain-button"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "the underline starts faint and darkens on hover", pointsTo: '[data-slot="link"]', align: "start" },
  { example: "link-vs-plain-button", text: "a link goes somewhere, a button does something", pointsTo: '[data-slot="link"]', align: "end" },
]

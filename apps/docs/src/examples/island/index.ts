import { LayoutList } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = LayoutList

export const aliases = ["card", "list"]

export const usage = `import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

<Island variant="list">
  <ListRow>
    <ListRowText>
      <ListRowTitle>Opening hours</ListRowTitle>
    </ListRowText>
    <ListRowValue>12:00 – 23:00</ListRowValue>
  </ListRow>
</Island>`

export const examples = ["demo", "rows-with-subtitles", "content-island", "plain-rows"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "hover a row and the lines around it fade out", pointsTo: '[data-slot="list-row"]:last-child', align: "start" },
  { example: "rows-with-subtitles", text: "press a row and the fill goes a shade darker", pointsTo: '[data-slot="list-row"]:last-child', align: "end" },
]

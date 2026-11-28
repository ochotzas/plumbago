import { LayoutList } from "lucide-react"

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

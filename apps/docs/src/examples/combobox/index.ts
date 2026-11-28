import { ListFilter } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ListFilter

export const aliases = ["searchable select", "autocomplete", "multi-select", "multiselect", "tags input"]

export const usage = `import { Combobox, ComboboxContent, ComboboxField, ComboboxItem } from "@plumbago/ui/combobox"

const dishes = [
  { value: "ramen", label: "Tonkotsu ramen" },
  { value: "gyoza", label: "Pork gyoza" },
]

<Combobox items={dishes}>
  <ComboboxField placeholder="Search dishes" aria-label="Dish" />
  <ComboboxContent empty={(query) => \`No dish called “\${query}”.\`}>
    {(dish) => <ComboboxItem value={dish} />}
  </ComboboxContent>
</Combobox>`

export const examples = ["demo", "plain-list", "multiple", "in-an-island", "with-a-label"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "type a few letters, the match turns bold", pointsTo: '[data-slot="combobox-field"]', align: "start" },
  { example: "multiple", text: "focus a chip and press backspace to drop it", pointsTo: '[data-slot="combobox-chip"]', align: "start" },
]

import { TextSearch } from "lucide-react"

export const icon = TextSearch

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

import { Combobox, ComboboxContent, ComboboxField, ComboboxItem } from "@plumbago/ui/combobox"
import { FieldDescription, FieldLabel, FieldRoot } from "@plumbago/ui/field"

const allergens = [
  { value: "sesame", label: "Sesame" },
  { value: "gluten", label: "Gluten" },
  { value: "dairy", label: "Dairy" },
  { value: "nuts", label: "Nuts" },
  { value: "eggs", label: "Eggs" },
  { value: "shellfish", label: "Shellfish" },
  { value: "soy", label: "Soy" },
]

export default function ComboboxWithALabel() {
  return (
    <FieldRoot className="max-w-80">
      <FieldLabel>Contains</FieldLabel>
      <Combobox multiple items={allergens}>
        <ComboboxField placeholder="Add allergens" />
        <ComboboxContent empty={(query) => `No allergen called “${query}”.`}>{(allergen) => <ComboboxItem value={allergen} />}</ComboboxContent>
      </Combobox>
      <FieldDescription>Shown to guests on the menu.</FieldDescription>
    </FieldRoot>
  )
}

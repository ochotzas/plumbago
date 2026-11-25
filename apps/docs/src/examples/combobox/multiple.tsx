import { Combobox, ComboboxContent, ComboboxField, ComboboxItem } from "@plumbago/ui/combobox"

const allergens = [
  { value: "sesame", label: "Sesame" },
  { value: "gluten", label: "Gluten" },
  { value: "dairy", label: "Dairy" },
  { value: "nuts", label: "Nuts" },
  { value: "eggs", label: "Eggs" },
  { value: "shellfish", label: "Shellfish" },
  { value: "soy", label: "Soy" },
  { value: "fish", label: "Fish" },
  { value: "celery", label: "Celery" },
  { value: "mustard", label: "Mustard" },
]

export default function ComboboxMultiple() {
  return (
    <div className="w-full max-w-sm">
      <Combobox multiple items={allergens} defaultValue={allergens.filter((allergen) => ["sesame", "dairy"].includes(allergen.value))}>
        <ComboboxField placeholder="Add allergens" aria-label="Allergens" />
        <ComboboxContent empty={(query) => `No allergen called “${query}”.`}>{(allergen) => <ComboboxItem value={allergen} />}</ComboboxContent>
      </Combobox>
    </div>
  )
}

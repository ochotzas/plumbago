import { Combobox, ComboboxContent, ComboboxField, ComboboxItem } from "@plumbago/ui/combobox"

const dishes = [
  { value: "ramen", label: "Tonkotsu ramen" },
  { value: "gyoza", label: "Pork gyoza" },
  { value: "bao", label: "Braised pork bao" },
  { value: "tempura", label: "Vegetable tempura" },
  { value: "katsu", label: "Chicken katsu curry" },
  { value: "udon", label: "Beef udon" },
  { value: "edamame", label: "Salted edamame" },
  { value: "mochi", label: "Matcha mochi" },
  { value: "miso", label: "Miso soup" },
  { value: "tartare", label: "Tuna tartare" },
]

export default function ComboboxPlainList() {
  return (
    <div className="w-full max-w-sm">
      <Combobox items={dishes}>
        <ComboboxField placeholder="Search dishes" aria-label="Dish" />
        <ComboboxContent empty={(query) => `No dish called “${query}”.`}>{(dish) => <ComboboxItem value={dish} />}</ComboboxContent>
      </Combobox>
    </div>
  )
}

import { Avatar } from "@plumbago/ui/avatar"
import { Combobox, ComboboxContent, ComboboxField, ComboboxItem } from "@plumbago/ui/combobox"

const photos: Record<string, string> = {
  ana: "/people/ana-lima.webp",
  marta: "/people/marta-rossi.webp",
  jonas: "/people/jonas-weber.webp",
}

const chefs = [
  { value: "ana", label: "Ána Lima", subtitle: "Head chef" },
  { value: "marta", label: "Marta Rossi", subtitle: "Sous chef" },
  { value: "jonas", label: "Jonas Weber", subtitle: "Pastry chef" },
  { value: "tomas", label: "Tomás Silva", subtitle: "Grill" },
  { value: "priya", label: "Priya Nair", subtitle: "Sauce station" },
  { value: "li", label: "Li Wei", subtitle: "Prep cook" },
  { value: "omar", label: "Omar Haddad", subtitle: "Line cook" },
]

export default function ComboboxDemo() {
  return (
    <div className="w-full max-w-sm">
      <Combobox items={chefs} defaultValue={chefs.find((chef) => chef.value === "marta")}>
        <ComboboxField
          placeholder="Assign a chef"
          aria-label="Chef"
          leading={(chef) => <Avatar name={chef.label} src={photos[chef.value]} tone="category" size="sm" />}
        />
        <ComboboxContent empty={(query) => `No one called “${query}”.`}>
          {(chef) => <ComboboxItem value={chef} avatar={<Avatar name={chef.label} src={photos[chef.value]} tone="category" size="sm" />} />}
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

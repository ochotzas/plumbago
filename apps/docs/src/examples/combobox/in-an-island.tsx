import { Avatar } from "@plumbago/ui/avatar"
import { Combobox, ComboboxContent, ComboboxField, ComboboxItem } from "@plumbago/ui/combobox"
import { Island, IslandLabel } from "@plumbago/ui/island"

const servers = [
  { value: "noor", label: "Noor Haddad", subtitle: "Floor lead" },
  { value: "felix", label: "Felix Brandt", subtitle: "Bar" },
  { value: "sofia", label: "Sofia Marques", subtitle: "Terrace" },
  { value: "kai", label: "Kai Tanaka", subtitle: "Host" },
]

export default function ComboboxInAnIsland() {
  return (
    <Island className="w-full max-w-sm">
      <IslandLabel>Table 12</IslandLabel>
      <Combobox items={servers}>
        <ComboboxField placeholder="Assign a server" aria-label="Server" leading={(server) => <Avatar name={server.label} tone="category" size="sm" />} />
        <ComboboxContent empty={(query) => `No one called “${query}”.`}>
          {(server) => <ComboboxItem value={server} avatar={<Avatar name={server.label} tone="category" size="sm" />} />}
        </ComboboxContent>
      </Combobox>
    </Island>
  )
}

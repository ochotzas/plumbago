import { Avatar, type AvatarProps } from "@plumbago/ui/avatar"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"

const staff: { name: string; role: string; src?: string; status?: AvatarProps["status"]; statusLabel?: string }[] = [
  { name: "Ana Lima", role: "Head chef", src: "/people/ana-lima.webp", status: "success", statusLabel: "on shift" },
  { name: "Jonas Weber", role: "Sommelier", src: "/people/jonas-weber.webp", status: "warning", statusLabel: "on break" },
  { name: "Priya Nair", role: "Floor manager" },
  { name: "Tom Okafor", role: "Line cook", status: "danger", statusLabel: "called in sick" },
]

export default function AvatarStatus() {
  return (
    <Island variant="list" className="w-full max-w-md">
      {staff.map((person) => (
        <ListRow key={person.name}>
          <Avatar name={person.name} src={person.src} tone="category" status={person.status} statusLabel={person.statusLabel} />
          <ListRowText>
            <ListRowTitle>{person.name}</ListRowTitle>
            <ListRowSubtitle>{person.statusLabel ? `${person.role}, ${person.statusLabel}` : person.role}</ListRowSubtitle>
          </ListRowText>
        </ListRow>
      ))}
    </Island>
  )
}

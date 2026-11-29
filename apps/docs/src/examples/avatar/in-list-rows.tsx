import { Avatar } from "@plumbago/ui/avatar"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

const staff = [
  { name: "Ana Lima", role: "Head chef", shift: "14:00", src: "/people/ana-lima.webp" },
  { name: "Jonas Weber", role: "Sommelier", shift: "17:00" },
  { name: "Priya Nair", role: "Floor manager", shift: "11:30" },
]

export default function AvatarInListRows() {
  return (
    <Island variant="list" className="w-full max-w-md">
      {staff.map((person) => (
        <ListRow key={person.name}>
          <Avatar name={person.name} src={person.src} tone="category" />
          <ListRowText>
            <ListRowTitle>{person.name}</ListRowTitle>
            <ListRowSubtitle>{person.role}</ListRowSubtitle>
          </ListRowText>
          <ListRowValue className="tabular-nums">{person.shift}</ListRowValue>
        </ListRow>
      ))}
    </Island>
  )
}

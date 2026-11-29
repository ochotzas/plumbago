import { Avatar } from "@plumbago/ui/avatar"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"

export default function AvatarDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-footnote text-ink-2">Friday, 16 October</span>
        <button type="button" aria-label="Your account" className="relative rounded-full after:absolute after:-inset-1.5 active:scale-press">
          <Avatar name="Marta Rossi" src="/people/marta-rossi.webp" />
        </button>
      </div>
      <h3 className="text-title1 font-bold text-ink">Tonight</h3>
      <Island variant="list">
        <ListRow>
          <Avatar name="Ana Lima" src="/people/ana-lima.webp" />
          <ListRowText>
            <ListRowTitle>Ana Lima</ListRowTitle>
            <ListRowSubtitle>Head chef</ListRowSubtitle>
          </ListRowText>
        </ListRow>
        <ListRow>
          <Avatar name="Priya Nair" />
          <ListRowText>
            <ListRowTitle>Priya Nair</ListRowTitle>
            <ListRowSubtitle>Floor manager</ListRowSubtitle>
          </ListRowText>
        </ListRow>
        <ListRow>
          <Avatar name="Sam Cohen" tone="category" />
          <ListRowText>
            <ListRowTitle>Sam Cohen</ListRowTitle>
            <ListRowSubtitle>Pastry</ListRowSubtitle>
          </ListRowText>
        </ListRow>
      </Island>
    </div>
  )
}

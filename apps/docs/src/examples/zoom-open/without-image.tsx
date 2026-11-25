import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ZoomOpen, ZoomOpenCard, ZoomOpenContent, ZoomOpenScreen, ZoomOpenTitle } from "@plumbago/ui/zoom-open"

const bookings = [
  ["Haddad", "4 guests", "18:30", "Window table"],
  ["Okafor", "2 guests", "19:00", "Anniversary"],
  ["Lindqvist", "6 guests", "19:45", "One vegan"],
  ["Moreau", "3 guests", "20:30", "High chair"],
]

export default function ZoomOpenWithoutImage() {
  return (
    <ZoomOpen>
      <ZoomOpenCard className="w-full max-w-sm">
        <span className="block p-4">
          <span className="block text-footnote text-ink-2">Tonight</span>
          <span className="block text-headline font-semibold">Bookings</span>
          <span className="block text-footnote text-ink-2">{bookings.length} tables, first seating 18:30</span>
        </span>
      </ZoomOpenCard>
      <ZoomOpenScreen>
        <ZoomOpenContent className="max-w-read pt-20 pb-16">
          <ZoomOpenTitle className="mb-6">Tonight's bookings</ZoomOpenTitle>
          <Island variant="list">
            {bookings.map(([name, guests, time, note]) => (
              <ListRow key={name}>
                <ListRowText>
                  <ListRowTitle>{name}</ListRowTitle>
                  <ListRowSubtitle>
                    {guests} · {note}
                  </ListRowSubtitle>
                </ListRowText>
                <ListRowValue>{time}</ListRowValue>
              </ListRow>
            ))}
          </Island>
        </ZoomOpenContent>
      </ZoomOpenScreen>
    </ZoomOpen>
  )
}

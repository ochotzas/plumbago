import { Avatar } from "@plumbago/ui/avatar"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderContext, PageHeaderTitle } from "@plumbago/ui/page-header"

const bookings = [
  ["Table for 2, Marta Rossi", "18:00"],
  ["Table for 4, Jonas Weber", "18:30"],
  ["Table for 6, Ana Silva", "19:00"],
  ["Table for 2, Sam Okafor", "19:15"],
  ["Table for 3, Lena Fischer", "19:45"],
  ["Table for 8, Birthday, Marko", "20:00"],
  ["Table for 2, Chen Wei", "20:30"],
  ["Table for 5, Priya Nair", "21:00"],
  ["Table for 2, Tom Becker", "21:15"],
  ["Table for 4, Ines Costa", "21:30"],
]

export default function PageHeaderWide() {
  return (
    <div className="h-[480px] w-full overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg">
      <PageHeader>
        <PageHeaderBar trailing={<Avatar name="Marta Rossi" src="/people/marta-rossi.webp" />} />
        <PageHeaderContext>Friday 28 November</PageHeaderContext>
        <PageHeaderTitle>Bookings</PageHeaderTitle>
        <div className="mx-auto max-w-app px-gutter pb-6">
          <Island variant="list">
            {bookings.map(([booking, time]) => (
              <ListRow key={booking}>
                <ListRowText>
                  <ListRowTitle>{booking}</ListRowTitle>
                </ListRowText>
                <ListRowValue>{time}</ListRowValue>
              </ListRow>
            ))}
          </Island>
        </div>
      </PageHeader>
    </div>
  )
}

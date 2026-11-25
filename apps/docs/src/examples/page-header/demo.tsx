import { Avatar } from "@plumbago/ui/avatar"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderContext, PageHeaderTitle } from "@plumbago/ui/page-header"

const tasks = [
  ["Water the plants", "8:00"],
  ["Call Mum", "9:30"],
  ["Renew passport", "10:00"],
  ["Return the jacket", "11:15"],
  ["Book dentist", "12:00"],
  ["Send invoice #24", "13:30"],
  ["Fix the bike light", "14:00"],
  ["Buy coffee beans", "15:00"],
  ["Print boarding pass", "16:00"],
  ["Read chapter 4", "17:30"],
  ["Back up photos", "18:00"],
  ["Plan Sunday lunch", "19:00"],
  ["Order flowers", "19:30"],
  ["Stretch for ten minutes", "21:00"],
  ["Pack the gym bag", "21:30"],
]

export default function PageHeaderDemo() {
  return (
    <div className="h-[560px] w-full max-w-[390px] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg">
      <PageHeader>
        <PageHeaderBar trailing={<Avatar name="Olger C" />} />
        <PageHeaderContext>Tuesday 25 November</PageHeaderContext>
        <PageHeaderTitle>Today</PageHeaderTitle>
        <div className="mx-auto max-w-app px-gutter pb-6">
          <Island variant="list">
            {tasks.map(([task, time]) => (
              <ListRow key={task}>
                <ListRowText>
                  <ListRowTitle>{task}</ListRowTitle>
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

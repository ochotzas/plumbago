import { Avatar } from "@plumbago/ui/avatar"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderContext, PageHeaderTitle } from "@plumbago/ui/page-header"

const tasks = [
  ["Bake focaccia", "8:00"],
  ["Take the fish delivery", "9:00"],
  ["Make the beef stock", "9:30"],
  ["Pick basil and mint", "10:00"],
  ["Roll the tagliatelle", "10:30"],
  ["Prep burrata plates", "11:00"],
  ["Brief the floor team", "11:30"],
  ["Open for lunch", "12:00"],
  ["Restock the bar fridge", "14:30"],
  ["Marinate the lamb", "15:00"],
  ["Bake the fig tarts", "16:00"],
  ["Set tables for 40", "17:00"],
  ["Taste the specials", "17:30"],
  ["Open for dinner", "18:00"],
  ["Count the till", "23:30"],
]

export default function PageHeaderDemo() {
  return (
    <div className="h-[560px] w-full max-w-[390px] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg">
      <PageHeader>
        <PageHeaderBar trailing={<Avatar name="Marta Rossi" src="/people/marta-rossi.webp" />} />
        <PageHeaderContext>Friday 28 November</PageHeaderContext>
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

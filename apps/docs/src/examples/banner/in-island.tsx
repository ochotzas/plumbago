import { Banner, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { WifiOff } from "lucide-react"

const tasks = [
  { title: "Order flour and butter", due: "Today" },
  { title: "Print the autumn menu", due: "Tomorrow" },
]

export default function BannerInIsland() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <div className="p-3 pb-1">
        <Banner>
          <BannerIcon>
            <WifiOff strokeWidth={1.75} />
          </BannerIcon>
          <BannerContent>
            <BannerTitle>You're offline</BannerTitle>
            <BannerDescription>Changes will sync when you're back.</BannerDescription>
          </BannerContent>
        </Banner>
      </div>
      {tasks.map((task) => (
        <ListRow key={task.title}>
          <ListRowText>
            <ListRowTitle>{task.title}</ListRowTitle>
            <ListRowSubtitle>{task.due}</ListRowSubtitle>
          </ListRowText>
        </ListRow>
      ))}
    </Island>
  )
}

import { Banner, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { WifiOff } from "lucide-react"

export default function BannerInIsland() {
  return (
    <Island className="w-full max-w-md p-3">
      <Banner>
        <BannerIcon>
          <WifiOff strokeWidth={1.75} />
        </BannerIcon>
        <BannerContent>
          <BannerTitle>You're offline.</BannerTitle>
          <BannerDescription>Changes will sync when you're back.</BannerDescription>
        </BannerContent>
      </Banner>
      <div className="mt-1">
        <ListRow>
          <ListRowText>
            <ListRowTitle>Order flour and butter</ListRowTitle>
            <ListRowSubtitle>Today</ListRowSubtitle>
          </ListRowText>
        </ListRow>
        <ListRow>
          <ListRowText>
            <ListRowTitle>Print the autumn menu</ListRowTitle>
            <ListRowSubtitle>Tomorrow</ListRowSubtitle>
          </ListRowText>
        </ListRow>
      </div>
    </Island>
  )
}

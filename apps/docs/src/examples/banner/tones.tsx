import { Banner, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { CircleCheck, Clock, WifiOff } from "lucide-react"

export default function BannerTones() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Banner>
        <BannerIcon>
          <WifiOff strokeWidth={1.75} />
        </BannerIcon>
        <BannerContent>
          <BannerTitle>You're offline.</BannerTitle>
          <BannerDescription>Changes will sync when you're back.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner tone="success">
        <BannerIcon>
          <CircleCheck strokeWidth={1.75} />
        </BannerIcon>
        <BannerContent>
          <BannerTitle>Menu published</BannerTitle>
          <BannerDescription>Guests can see the autumn menu.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner tone="warning">
        <BannerIcon>
          <Clock strokeWidth={1.75} />
        </BannerIcon>
        <BannerContent>
          <BannerTitle>Trial ends in 3 days</BannerTitle>
        </BannerContent>
      </Banner>
    </div>
  )
}

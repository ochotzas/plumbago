import { Banner, BannerAction, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { TriangleAlert } from "lucide-react"

export default function BannerDemo() {
  return (
    <Banner tone="danger" className="w-full max-w-lg">
      <BannerIcon>
        <TriangleAlert strokeWidth={1.75} />
      </BannerIcon>
      <BannerContent>
        <BannerTitle>Sync failed</BannerTitle>
        <BannerDescription>Your tasks are saved on this phone.</BannerDescription>
      </BannerContent>
      <BannerAction>Try again</BannerAction>
    </Banner>
  )
}

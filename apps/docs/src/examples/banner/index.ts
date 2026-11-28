import { BellRing } from "lucide-react"

export const icon = BellRing

export const aliases = ["alert", "notice", "callout", "message"]

export const usage = `import { Banner, BannerAction, BannerContent, BannerIcon, BannerTitle } from "@plumbago/ui/banner"

<Banner tone="danger">
  <BannerIcon>
    <TriangleAlert strokeWidth={1.75} />
  </BannerIcon>
  <BannerContent>
    <BannerTitle>Sync failed</BannerTitle>
  </BannerContent>
  <BannerAction>Try again</BannerAction>
</Banner>`

export const examples = ["demo", "tones", "with-close", "in-island"]

import { BellRing } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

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

export const notes: ExampleNote[] = [
  { example: "demo", text: "on a phone the action drops under the text", pointsTo: '[data-slot="banner-action"]', align: "end" },
  { example: "with-close", text: "dismiss it and the space closes up behind it", pointsTo: '[data-slot="banner-close"]', align: "end" },
]

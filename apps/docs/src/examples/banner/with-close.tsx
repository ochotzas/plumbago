import { Banner, BannerAction, BannerClose, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { Button } from "@plumbago/ui/button"
import { Clock } from "lucide-react"
import { useState } from "react"

export default function BannerWithClose() {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      {open ? (
        <Banner tone="warning" className="w-full">
          <BannerIcon>
            <Clock strokeWidth={1.75} />
          </BannerIcon>
          <BannerContent>
            <BannerTitle>Trial ends in 3 days</BannerTitle>
            <BannerDescription>Pick a plan to keep your menus.</BannerDescription>
          </BannerContent>
          <BannerAction>See plans</BannerAction>
          <BannerClose onClick={() => setOpen(false)} />
        </Banner>
      ) : (
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Show banner
        </Button>
      )}
    </div>
  )
}

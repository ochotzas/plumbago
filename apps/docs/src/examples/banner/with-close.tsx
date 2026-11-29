import { Banner, BannerAction, BannerClose, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { Button } from "@plumbago/ui/button"
import { Clock } from "lucide-react"
import { useState } from "react"

export default function BannerWithClose() {
  const [open, setOpen] = useState(true)
  const [gone, setGone] = useState(false)
  return (
    <div className="flex w-full max-w-lg flex-col items-center">
      <Banner tone="warning" open={open} onExitComplete={() => setGone(true)} className="w-full">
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
      {gone && (
        <Button
          variant="secondary"
          className="starting:opacity-0 starting:blur-[8px] transition-[opacity,filter] duration-base ease-out motion-reduce:starting:blur-none"
          onClick={() => {
            setGone(false)
            setOpen(true)
          }}
        >
          Show banner
        </Button>
      )}
    </div>
  )
}

import { Expand } from "lucide-react"

export const icon = Expand

export const aliases = ["zoom", "expand", "open card", "hero transition", "shared element", "detail screen"]

export const usage = `import { ZoomOpen, ZoomOpenCard, ZoomOpenCardImage, ZoomOpenContent, ZoomOpenHeaderImage, ZoomOpenScreen, ZoomOpenTitle } from "@plumbago/ui/zoom-open"

<ZoomOpen>
  <ZoomOpenCard>
    <ZoomOpenCardImage>
      <img src="/dishes/burrata.jpg" alt="" />
    </ZoomOpenCardImage>
    <span className="block p-4 font-medium">Burrata with figs</span>
  </ZoomOpenCard>
  <ZoomOpenScreen>
    <ZoomOpenHeaderImage>
      <img src="/dishes/burrata.jpg" alt="" />
    </ZoomOpenHeaderImage>
    <ZoomOpenContent>
      <ZoomOpenTitle>Burrata with figs</ZoomOpenTitle>
    </ZoomOpenContent>
  </ZoomOpenScreen>
</ZoomOpen>`

export const examples = ["demo", "without-image"]

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"

const dish = "Slow-roasted lamb shoulder with smoked aubergine, pomegranate and mint yoghurt"

export default function TooltipTruncatedText() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<a href="#lamb-shoulder" />} className="block max-w-60 truncate font-medium">
          {dish}
        </TooltipTrigger>
        <TooltipContent>{dish}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

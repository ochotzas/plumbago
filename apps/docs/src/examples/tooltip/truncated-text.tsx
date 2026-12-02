import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"
import { useState } from "react"

const dishes = ["Burrata with figs", "Slow-roasted lamb shoulder with smoked aubergine, pomegranate and mint yoghurt"]

function DishName({ name }: { name: string }) {
  const [truncated, setTruncated] = useState(false)

  return (
    <Tooltip disabled={!truncated}>
      <TooltipTrigger
        render={<span tabIndex={truncated ? 0 : undefined} />}
        className="block max-w-60 truncate font-medium outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-accent"
        onPointerEnter={(event) => setTruncated(event.currentTarget.scrollWidth > event.currentTarget.clientWidth)}
        onFocus={(event) => setTruncated(event.currentTarget.scrollWidth > event.currentTarget.clientWidth)}
        ref={(element: HTMLElement | null) => {
          if (element) setTruncated(element.scrollWidth > element.clientWidth)
        }}
      >
        {name}
      </TooltipTrigger>
      <TooltipContent>{name}</TooltipContent>
    </Tooltip>
  )
}

export default function TooltipTruncatedText() {
  return (
    <TooltipProvider>
      <div className="flex flex-col gap-3">
        {dishes.map((dish) => (
          <DishName key={dish} name={dish} />
        ))}
      </div>
    </TooltipProvider>
  )
}

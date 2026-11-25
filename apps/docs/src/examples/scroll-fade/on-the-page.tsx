import { ScrollFade } from "@plumbago/ui/scroll-fade"

const notes = [
  "Fish arrives at 7:30, check the ice before signing.",
  "Switch the pasta special to the mushroom ragu on Thursday.",
  "The walk-in cooler logged 6 degrees overnight. Ask maintenance to look at the door seal.",
  "Two servers are out Saturday, so the patio closes at 9.",
  "Tasting menu tickets sell out fast, so open bookings at noon.",
  "Deep clean the hood filters before the inspection next week.",
  "Collect the new aprons from the print shop on Friday.",
  "Dessert photos are due to the website team by the end of the month.",
]

export default function ScrollFadeOnThePage() {
  return (
    <ScrollFade className="h-64 w-full max-w-md">
      <div className="flex flex-col gap-4 py-4">
        {notes.map((note) => (
          <p key={note} className="text-body text-ink">
            {note}
          </p>
        ))}
      </div>
    </ScrollFade>
  )
}

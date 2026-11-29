import { BackButton } from "@plumbago/ui/back-button"

export default function BackButtonAsALink() {
  return (
    <div className="w-full max-w-md">
      <BackButton render={<a href="#reservations" />}>Reservations</BackButton>
      <h2 className="mt-2 text-title1 font-bold text-ink">Table for four</h2>
      <p className="mt-1 text-footnote text-ink-2">Friday, 16 October at 19:30</p>
    </div>
  )
}

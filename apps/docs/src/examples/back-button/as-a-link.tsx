import { BackButton } from "@plumbago/ui/back-button"

export default function BackButtonAsALink() {
  return (
    <div className="w-full max-w-md">
      <BackButton render={<a href="#lists" />}>Lists</BackButton>
      <h2 className="mt-2 text-title1 font-bold text-ink">Trip to Lisbon</h2>
    </div>
  )
}

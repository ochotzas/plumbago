import { BackButton } from "@plumbago/ui/back-button"

export default function BackButtonDemo() {
  return (
    <div className="w-full max-w-md">
      <BackButton>Menu</BackButton>
      <h2 className="mt-2 text-title1 font-bold text-ink">Mains</h2>
      <p className="mt-1 text-footnote text-ink-2">8 dishes, 2 sold out</p>
    </div>
  )
}

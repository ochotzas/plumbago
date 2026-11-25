import { Link } from "@plumbago/ui/link"

export default function LinkDemo() {
  return (
    <p className="max-w-read text-body text-ink">
      Dishes marked as vegan are checked against the <Link href="/allergens">allergen guide</Link> before the menu goes live.
    </p>
  )
}

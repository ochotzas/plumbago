import { Button } from "@plumbago/ui/button"
import { Link } from "@plumbago/ui/link"

export default function LinkVsPlainButton() {
  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <p className="text-body text-ink">
        Tables are held for 15 minutes. See the <Link href="/policy">booking policy</Link> for details.
      </p>
      <Button variant="plain" size="sm" className="-ml-4">
        Show all reservations
      </Button>
    </div>
  )
}

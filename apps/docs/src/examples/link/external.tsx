import { Link } from "@plumbago/ui/link"

export default function LinkExternal() {
  return (
    <p className="max-w-read text-body text-ink">
      Fish arrives every morning before 9.{" "}
      <Link href="https://example.com" target="_blank">
        Order from the supplier
      </Link>{" "}
      by 18:00 the day before.
    </p>
  )
}

import { Island } from "@plumbago/ui/island"
import { Progress } from "@plumbago/ui/progress"

export default function ProgressIndeterminate() {
  return (
    <Island className="flex w-full max-w-xs flex-col gap-3">
      <span className="text-footnote text-ink-2">Syncing tasks…</span>
      <Progress value={null} aria-label="Syncing tasks" />
    </Island>
  )
}

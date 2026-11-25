import { Island } from "@plumbago/ui/island"
import { Progress } from "@plumbago/ui/progress"

export default function ProgressContinuous() {
  return (
    <Island className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex items-baseline gap-2">
        <span className="text-stat font-bold text-ink tabular-nums">64</span>
        <span className="text-footnote text-ink-2">of 120 tasks done</span>
      </div>
      <Progress value={64} max={120} aria-label="Tasks done" />
    </Island>
  )
}

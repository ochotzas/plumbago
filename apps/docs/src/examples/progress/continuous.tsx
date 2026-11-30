import { Island } from "@plumbago/ui/island"
import { Progress, ProgressLabel } from "@plumbago/ui/progress"

export default function ProgressContinuous() {
  return (
    <Island className="w-full max-w-xs">
      <Progress value={64} max={120}>
        <ProgressLabel>
          <span className="text-stat font-bold text-ink tabular-nums">64</span>
          of 120 covers seated
        </ProgressLabel>
      </Progress>
    </Island>
  )
}

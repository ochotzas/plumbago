import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"
import { useEffect, useRef, useState } from "react"

export default function MorphButtonDemo() {
  const [status, setStatus] = useState<MorphButtonStatus>("idle")
  const [progress, setProgress] = useState(0)
  const timer = useRef<number>(undefined)

  useEffect(() => () => window.clearInterval(timer.current), [])

  function publish() {
    setProgress(0)
    setStatus("working")
    const startedAt = performance.now()
    window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      const elapsed = Math.min(1, (performance.now() - startedAt) / 2000)
      setProgress(elapsed)
      if (elapsed === 1) {
        window.clearInterval(timer.current)
        setStatus("done")
      }
    }, 100)
  }

  return (
    <MorphButton status={status} progress={progress} workingLabel="Publishing…" doneLabel="Live" onClick={publish} onDoneComplete={() => setStatus("idle")}>
      Publish autumn menu
    </MorphButton>
  )
}

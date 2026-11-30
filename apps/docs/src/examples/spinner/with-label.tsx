import { BlurSwap } from "@plumbago/lib/blur-swap"
import { cn } from "@plumbago/lib/cn"
import { Button } from "@plumbago/ui/button"
import { Spinner } from "@plumbago/ui/spinner"
import { Check } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

export default function SpinnerWithLabel() {
  const [saving, setSaving] = useState(true)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const save = useCallback(() => {
    setSaving(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSaving(false), 2200)
  }, [])

  useEffect(() => {
    save()
    return () => clearTimeout(timer.current)
  }, [save])

  return (
    <div className="flex flex-col items-center gap-4">
      <div role="status" className="flex items-center gap-2 text-footnote font-medium text-ink-2">
        <span className="grid size-5 place-items-center">
          <Spinner active={saving} delay={120} aria-hidden="true" className="col-start-1 row-start-1" />
          <Check
            strokeWidth={2.25}
            aria-hidden="true"
            className={cn(
              "col-start-1 row-start-1 size-5 text-success transition-[opacity,scale,filter]",
              saving ? "scale-80 opacity-0 blur-[2px] duration-base ease-in" : "delay-100 duration-spring ease-spring",
            )}
          />
        </span>
        <BlurSwap text={saving ? "Saving the menu…" : "Menu saved"} />
      </div>
      <Button variant="secondary" size="sm" onClick={save} disabled={saving}>
        Save again
      </Button>
    </div>
  )
}

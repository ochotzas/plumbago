import { Button } from "@plumbago/ui/button"
import { useState } from "react"

export default function ButtonLoading() {
  const [publishing, setPublishing] = useState(false)
  const [saving, setSaving] = useState(false)

  function run(setBusy: (busy: boolean) => void) {
    setBusy(true)
    setTimeout(() => setBusy(false), 1600)
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading={publishing} onClick={() => run(setPublishing)}>
        Publish menu
      </Button>
      <Button variant="secondary" loading={saving} onClick={() => run(setSaving)}>
        Save draft
      </Button>
    </div>
  )
}

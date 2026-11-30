import { cn } from "@plumbago/lib/cn"
import { Button } from "@plumbago/ui/button"
import { ConfirmDialog } from "@plumbago/ui/sheet"
import { useRef, useState } from "react"

const swap = "col-start-1 row-start-1 justify-self-center transition-[opacity,filter,translate,scale]"
const shown = "delay-[120ms] duration-spring ease-spring"
const hidden = "pointer-events-none opacity-0 duration-[160ms] ease-in motion-safe:-translate-y-1 motion-safe:scale-98 motion-safe:blur-[8px]"

export default function SheetConfirmDialog() {
  const [deleted, setDeleted] = useState(false)
  const restoreRef = useRef<HTMLButtonElement | null>(null)
  return (
    <div className="grid">
      <div className={cn(swap, deleted ? hidden : shown)} inert={deleted}>
        <ConfirmDialog
          trigger={<Button variant="destructive">Delete dish</Button>}
          title="Delete dish?"
          description="Lamb shoulder disappears from the menu and from today's orders."
          confirmLabel="Delete dish"
          onConfirm={() => setDeleted(true)}
          onOpenChangeComplete={(open) => {
            if (!open && deleted) restoreRef.current?.focus()
          }}
        />
      </div>
      <Button ref={restoreRef} variant="secondary" className={cn(swap, deleted ? shown : hidden)} inert={!deleted} onClick={() => setDeleted(false)}>
        Restore dish
      </Button>
    </div>
  )
}

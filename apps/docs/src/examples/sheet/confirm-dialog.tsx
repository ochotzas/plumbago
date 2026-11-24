import { Button } from "@plumbago/ui/button"
import { ConfirmDialog } from "@plumbago/ui/sheet"
import { useState } from "react"

export default function SheetConfirmDialog() {
  const [deleted, setDeleted] = useState(false)
  if (deleted)
    return (
      <Button variant="secondary" onClick={() => setDeleted(false)}>
        Restore dish
      </Button>
    )
  return (
    <ConfirmDialog
      trigger={<Button variant="destructive">Delete dish</Button>}
      title="Delete dish?"
      description="Lamb shoulder disappears from the menu and from today's orders."
      confirmLabel="Delete dish"
      onConfirm={() => setDeleted(true)}
    />
  )
}

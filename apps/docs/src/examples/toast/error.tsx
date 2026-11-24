import { Button } from "@plumbago/ui/button"
import { toast } from "@plumbago/ui/toast"

export default function ToastError() {
  return (
    <Button variant="secondary" onClick={() => toast.error("Couldn't publish. Check your connection.")}>
      Publish menu
    </Button>
  )
}

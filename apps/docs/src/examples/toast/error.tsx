import { Button } from "@plumbago/ui/button"
import { Toaster, toast } from "@plumbago/ui/toast"

export default function ToastError() {
  return (
    <>
      <Toaster />
      <Button variant="secondary" onClick={() => toast.error("Couldn't publish. Check your connection.")}>
        Publish menu
      </Button>
    </>
  )
}

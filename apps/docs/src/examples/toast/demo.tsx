import { Button } from "@plumbago/ui/button"
import { Toaster, toast } from "@plumbago/ui/toast"

export default function ToastDemo() {
  return (
    <>
      <Toaster />
      <Button onClick={() => toast("Menu saved")}>Save menu</Button>
    </>
  )
}

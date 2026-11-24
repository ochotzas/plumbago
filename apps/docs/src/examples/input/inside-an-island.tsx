import { TextField } from "@plumbago/ui/input"
import { Island } from "@plumbago/ui/island"

export default function InputInsideAnIsland() {
  return (
    <Island className="flex w-full max-w-md flex-col gap-4">
      <TextField label="Table name" placeholder="Window 4" />
      <TextField label="Seats" type="number" defaultValue="12" error="This table seats 8 at most." />
    </Island>
  )
}

import { Island } from "@plumbago/ui/island"
import { TextareaField } from "@plumbago/ui/textarea"

export default function TextareaInsideAnIsland() {
  return (
    <Island className="w-full max-w-md">
      <TextareaField label="Note for the kitchen" placeholder="No onions on table 4's mains" />
    </Island>
  )
}

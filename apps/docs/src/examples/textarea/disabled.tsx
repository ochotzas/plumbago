import { TextareaField } from "@plumbago/ui/textarea"

export default function TextareaDisabled() {
  return (
    <div className="w-full max-w-sm">
      <TextareaField label="Supplier note" defaultValue="Delivered Tuesdays and Fridays before 10:00." disabled />
    </div>
  )
}

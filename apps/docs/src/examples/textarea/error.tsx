import { TextareaField } from "@plumbago/ui/textarea"

export default function TextareaError() {
  return (
    <div className="w-full max-w-sm">
      <TextareaField label="Allergens" placeholder="Sesame, nuts" error="List the allergens, or write “None”." />
    </div>
  )
}

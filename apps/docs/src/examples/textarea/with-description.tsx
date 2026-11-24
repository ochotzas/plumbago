import { TextareaField } from "@plumbago/ui/textarea"

export default function TextareaWithDescription() {
  return (
    <div className="w-full max-w-sm">
      <TextareaField
        label="Description"
        defaultValue="Charred over vine cuttings, finished with smoked salt and a spoon of salsa verde."
        description="Shown under the dish name on the menu."
      />
    </div>
  )
}

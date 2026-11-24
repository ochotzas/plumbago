import { TextField } from "@plumbago/ui/input"

export default function InputDisabled() {
  return (
    <div className="w-full max-w-sm">
      <TextField label="Kitchen station" defaultValue="Grill" disabled />
    </div>
  )
}

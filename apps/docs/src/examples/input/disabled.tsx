import { TextField } from "@plumbago/ui/input"

export default function InputDisabled() {
  return (
    <div className="w-full max-w-80">
      <TextField label="Kitchen station" defaultValue="Grill" disabled />
    </div>
  )
}

import { TextField } from "@plumbago/ui/input"

export default function InputError() {
  return (
    <div className="w-full max-w-sm">
      <TextField label="Price" placeholder="0.00" inputMode="decimal" error="Enter a price, like 14.50." />
    </div>
  )
}

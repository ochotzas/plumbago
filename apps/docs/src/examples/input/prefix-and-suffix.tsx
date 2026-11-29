import { TextField } from "@plumbago/ui/input"

export default function InputPrefixAndSuffix() {
  return (
    <div className="flex w-full max-w-80 flex-col gap-4">
      <TextField label="Price" prefix="€" inputMode="decimal" defaultValue="14.50" />
      <TextField label="Prep time" suffix="min" inputMode="numeric" defaultValue="25" />
    </div>
  )
}

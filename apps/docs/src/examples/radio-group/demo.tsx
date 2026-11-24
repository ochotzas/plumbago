import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

const services = [
  { value: "table", label: "Table service" },
  { value: "counter", label: "Order at the counter" },
  { value: "qr", label: "Order by QR code" },
]

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="table" aria-label="Service">
      {services.map((service) => (
        <label key={service.value} className="flex h-11 items-center gap-3">
          <Radio value={service.value} />
          {service.label}
        </label>
      ))}
    </RadioGroup>
  )
}

import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

const services = [
  { value: "table", label: "Table service" },
  { value: "counter", label: "Order at the counter" },
  { value: "qr", label: "Order by QR code" },
]

export default function RadioGroupDemo() {
  return (
    <div className="flex flex-col gap-2">
      <span id="service-label" className="text-footnote font-semibold text-ink-2">
        Service
      </span>
      <RadioGroup defaultValue="table" aria-labelledby="service-label">
        {services.map((service) => (
          <label key={service.value} className="flex h-11 cursor-pointer items-center gap-3">
            <Radio value={service.value} />
            {service.label}
          </label>
        ))}
      </RadioGroup>
    </div>
  )
}

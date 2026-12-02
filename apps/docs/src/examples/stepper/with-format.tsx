import { Stepper } from "@plumbago/ui/stepper"

export default function StepperWithFormat() {
  return (
    <Stepper
      label="Deposit"
      defaultValue={50}
      min={0}
      max={500}
      step={10}
      locale="en-IE"
      format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
    />
  )
}

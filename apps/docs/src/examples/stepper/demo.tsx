import { Stepper } from "@plumbago/ui/stepper"

export default function StepperDemo() {
  return <Stepper label="Guests" defaultValue={2} min={1} max={12} />
}

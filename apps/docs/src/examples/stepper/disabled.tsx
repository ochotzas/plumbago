import { Stepper } from "@plumbago/ui/stepper"

export default function StepperDisabled() {
  return <Stepper label="Guests" defaultValue={6} min={1} max={12} disabled />
}

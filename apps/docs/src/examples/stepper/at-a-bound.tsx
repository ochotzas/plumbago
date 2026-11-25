import { Stepper } from "@plumbago/ui/stepper"

export default function StepperAtABound() {
  return <Stepper label="Guests" defaultValue={1} min={1} max={12} />
}

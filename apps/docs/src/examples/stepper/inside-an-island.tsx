import { Island, ListRow, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Stepper } from "@plumbago/ui/stepper"

export default function StepperInsideAnIsland() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow>
        <ListRowText>
          <ListRowTitle>Portions</ListRowTitle>
        </ListRowText>
        <Stepper label="Portions" defaultValue={4} min={1} max={20} />
      </ListRow>
    </Island>
  )
}

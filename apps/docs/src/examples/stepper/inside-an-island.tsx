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
      <ListRow>
        <ListRowText>
          <ListRowTitle>Prep time</ListRowTitle>
        </ListRowText>
        <Stepper label="Prep time" defaultValue={25} min={5} max={120} step={5} format={{ style: "unit", unit: "minute" }} />
      </ListRow>
      <ListRow>
        <ListRowText>
          <ListRowTitle>Chillies</ListRowTitle>
        </ListRowText>
        <Stepper label="Chillies" defaultValue={2} min={0} max={5} />
      </ListRow>
    </Island>
  )
}

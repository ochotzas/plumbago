import { Island, IslandFooter, IslandLabel, ListRow, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Switch } from "@plumbago/ui/switch"

export default function IslandSettings() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Service</IslandLabel>
      <Island variant="list">
        <ListRow render={<label />}>
          <ListRowText>
            <ListRowTitle>Take reservations</ListRowTitle>
          </ListRowText>
          <Switch defaultChecked />
        </ListRow>
        <ListRow render={<label />}>
          <ListRowText>
            <ListRowTitle>Print kitchen tickets</ListRowTitle>
          </ListRowText>
          <Switch defaultChecked />
        </ListRow>
        <ListRow render={<label />}>
          <ListRowText>
            <ListRowTitle>Walk-ins only on Sundays</ListRowTitle>
          </ListRowText>
          <Switch />
        </ListRow>
      </Island>
      <IslandFooter>Turning off reservations hides the booking button on your website.</IslandFooter>
    </div>
  )
}

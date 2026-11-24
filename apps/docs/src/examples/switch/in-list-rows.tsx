import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Switch } from "@plumbago/ui/switch"

export default function SwitchInListRows() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow render={<label />}>
        <ListRowText>
          <ListRowTitle>Online orders</ListRowTitle>
          <ListRowSubtitle>Guests can order from their table</ListRowSubtitle>
        </ListRowText>
        <Switch defaultChecked />
      </ListRow>
      <ListRow render={<label />}>
        <ListRowText>
          <ListRowTitle>Kitchen printer</ListRowTitle>
          <ListRowSubtitle>Print a ticket for every order</ListRowSubtitle>
        </ListRowText>
        <Switch defaultChecked />
      </ListRow>
      <ListRow render={<label />}>
        <ListRowText>
          <ListRowTitle>Tips on receipts</ListRowTitle>
          <ListRowSubtitle>Managed by your payment provider</ListRowSubtitle>
        </ListRowText>
        <Switch disabled />
      </ListRow>
    </Island>
  )
}

import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Switch } from "@plumbago/ui/switch"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 40

export default function SwitchDemo() {
  return (
    <Stages>
      <div className="grid gap-3">
        <Stage label="On the page">
          <div className="flex flex-wrap items-center gap-6">
            <Switch aria-label="Accept online orders" defaultChecked />
            <Switch aria-label="Show prices" />
            <Switch aria-label="Archived" disabled />
            <Switch aria-label="Locked on" defaultChecked disabled />
          </div>
        </Stage>
        <Stage label="Inside an island" tone="surface">
          <div className="flex flex-wrap items-center gap-6">
            <Switch aria-label="Notify the kitchen" defaultChecked />
            <Switch aria-label="Notify the bar" />
            <Switch aria-label="Notify the host" disabled />
          </div>
        </Stage>
      </div>
      <Stage label="Trailing control in rows">
        <Island variant="list">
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
              <ListRowTitle>Happy hour pricing</ListRowTitle>
            </ListRowText>
            <Switch />
          </ListRow>
          <ListRow render={<label />}>
            <ListRowText>
              <ListRowTitle>Tips on receipts</ListRowTitle>
              <ListRowSubtitle>Managed by your payment provider</ListRowSubtitle>
            </ListRowText>
            <Switch disabled />
          </ListRow>
        </Island>
      </Stage>
    </Stages>
  )
}

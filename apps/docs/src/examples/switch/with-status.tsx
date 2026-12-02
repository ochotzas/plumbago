import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Switch } from "@plumbago/ui/switch"
import { useState } from "react"

export default function SwitchWithStatus() {
  const [taking, setTaking] = useState(true)

  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow render={<label />}>
        <ListRowText>
          <ListRowTitle>Table ordering</ListRowTitle>
          <ListRowSubtitle>
            <BlurSwap text={taking ? "Guests can order from their table" : "Paused, guests can only browse the menu"} />
          </ListRowSubtitle>
        </ListRowText>
        <Switch checked={taking} onCheckedChange={setTaking} />
      </ListRow>
    </Island>
  )
}

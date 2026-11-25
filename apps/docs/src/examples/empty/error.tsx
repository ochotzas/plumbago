import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { CloudOff } from "lucide-react"

export default function EmptyError() {
  return (
    <Empty>
      <EmptyIcon>
        <CloudOff strokeWidth={1.75} />
      </EmptyIcon>
      <EmptyTitle>Couldn’t load your menu</EmptyTitle>
      <EmptyDescription>Check your connection and try again.</EmptyDescription>
      <EmptyActions>
        <Button variant="secondary">Try again</Button>
      </EmptyActions>
    </Empty>
  )
}

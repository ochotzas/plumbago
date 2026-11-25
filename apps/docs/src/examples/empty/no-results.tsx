import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { SearchX } from "lucide-react"

export default function EmptyNoResults() {
  return (
    <Empty>
      <EmptyIcon>
        <SearchX strokeWidth={1.75} />
      </EmptyIcon>
      <EmptyTitle>No dishes match “tofu”</EmptyTitle>
      <EmptyDescription>Try another word, or clear the search to see the whole menu.</EmptyDescription>
      <EmptyActions>
        <Button variant="plain">Clear search</Button>
      </EmptyActions>
    </Empty>
  )
}

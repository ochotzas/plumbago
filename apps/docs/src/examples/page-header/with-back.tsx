import { BackButton } from "@plumbago/ui/back-button"
import { Button } from "@plumbago/ui/button"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderTitle } from "@plumbago/ui/page-header"
import { Plus } from "lucide-react"

const dishes = [
  ["Burrata with blood orange", "€14.50"],
  ["Beef tartare", "€16.00"],
  ["Roasted beet salad", "€11.00"],
  ["Wild mushroom risotto", "€21.00"],
  ["Sea bass with fennel", "€26.00"],
  ["Lamb shoulder", "€28.50"],
  ["Gnocchi with sage butter", "€18.00"],
  ["Charred cabbage", "€13.00"],
  ["Tiramisu", "€9.00"],
  ["Lemon sorbet", "€7.00"],
  ["Espresso", "€3.00"],
  ["House red, glass", "€8.00"],
  ["Sparkling water", "€4.00"],
]

export default function PageHeaderWithBack() {
  return (
    <div className="h-[560px] w-full max-w-[390px] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg">
      <PageHeader>
        <PageHeaderBar
          leading={<BackButton>Settings</BackButton>}
          trailing={
            <Button variant="plain" size="icon-sm" aria-label="Add dish">
              <Plus aria-hidden="true" strokeWidth={1.75} />
            </Button>
          }
        />
        <PageHeaderTitle>Menu</PageHeaderTitle>
        <div className="mx-auto max-w-app px-gutter pb-6">
          <Island variant="list">
            {dishes.map(([dish, price]) => (
              <ListRow key={dish}>
                <ListRowText>
                  <ListRowTitle>{dish}</ListRowTitle>
                </ListRowText>
                <ListRowValue>{price}</ListRowValue>
              </ListRow>
            ))}
          </Island>
        </div>
      </PageHeader>
    </div>
  )
}

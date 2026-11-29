import { BackButton } from "@plumbago/ui/back-button"
import { Island, ListRow, ListRowChevron, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderTitle } from "@plumbago/ui/page-header"
import { PageStack } from "@plumbago/ui/page-stack"
import { TabBarItem, TabBarList, TabBarRoot } from "@plumbago/ui/tab-bar"
import { ReceiptText, UtensilsCrossed } from "lucide-react"
import { useState } from "react"

const dishes = [
  ["risotto", "Wild mushroom risotto", "€21.00"],
  ["sea-bass", "Sea bass with fennel", "€26.00"],
  ["lamb", "Lamb shoulder", "€28.50"],
  ["tiramisu", "Tiramisu", "€9.00"],
]

const orders = [
  ["4021", "Table 6", "2 mains, 1 starter"],
  ["4020", "Table 2", "1 main, 2 desserts"],
  ["4019", "Takeaway", "3 mains"],
]

const parentOf = (path: string) => path.slice(0, path.lastIndexOf("/"))

function Screen({ path, onOpen, onBack }: { path: string; onOpen: (path: string) => void; onBack: () => void }) {
  const [, tab, id] = path.split("/")
  const dish = dishes.find(([slug]) => slug === id)
  const order = orders.find(([number]) => number === id)

  if (dish || order) {
    return (
      <PageHeader>
        <PageHeaderBar leading={<BackButton onClick={onBack}>{tab === "menu" ? "Menu" : "Orders"}</BackButton>} />
        <PageHeaderTitle>{dish ? dish[1] : `Order ${order?.[0]}`}</PageHeaderTitle>
        <p className="mx-auto max-w-app px-gutter text-body text-ink-2">{dish ? dish[2] : `${order?.[1]}: ${order?.[2]}`}</p>
      </PageHeader>
    )
  }

  return (
    <PageHeader>
      <PageHeaderBar />
      <PageHeaderTitle>{tab === "menu" ? "Menu" : "Orders"}</PageHeaderTitle>
      <div className="mx-auto max-w-app px-gutter pb-6">
        <Island variant="list">
          {tab === "menu"
            ? dishes.map(([slug, title, price]) => (
                <ListRow key={slug} render={<button type="button" onClick={() => onOpen(`${path}/${slug}`)} />}>
                  <ListRowText>
                    <ListRowTitle>{title}</ListRowTitle>
                  </ListRowText>
                  <ListRowValue>
                    {price}
                    <ListRowChevron />
                  </ListRowValue>
                </ListRow>
              ))
            : orders.map(([number, table, items]) => (
                <ListRow key={number} render={<button type="button" onClick={() => onOpen(`${path}/${number}`)} />}>
                  <ListRowText>
                    <ListRowTitle>{table}</ListRowTitle>
                    <ListRowSubtitle>{items}</ListRowSubtitle>
                  </ListRowText>
                  <ListRowValue>
                    <ListRowChevron />
                  </ListRowValue>
                </ListRow>
              ))}
        </Island>
      </div>
    </PageHeader>
  )
}

export default function PageStackTabs() {
  const [path, setPath] = useState("/menu")
  const tab = path.split("/")[1] ?? "menu"
  const back = () => setPath(parentOf(path))

  return (
    <TabBarRoot
      value={tab}
      onValueChange={(next) => setPath(`/${next}`)}
      className="h-[600px] w-full max-w-[390px] overflow-hidden rounded-xl border border-line"
    >
      <PageStack path={path} onBack={back} className="h-auto min-h-0 flex-1">
        <Screen path={path} onOpen={setPath} onBack={back} />
      </PageStack>
      <TabBarList aria-label="Main" className="pb-[22px]">
        <TabBarItem value="menu" icon={<UtensilsCrossed strokeWidth={1.75} />} activeIcon={<UtensilsCrossed strokeWidth={2.5} />}>
          Menu
        </TabBarItem>
        <TabBarItem value="orders" icon={<ReceiptText strokeWidth={1.75} />} activeIcon={<ReceiptText strokeWidth={2.5} />}>
          Orders
        </TabBarItem>
      </TabBarList>
    </TabBarRoot>
  )
}

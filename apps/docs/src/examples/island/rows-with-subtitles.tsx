import { Island, IslandLabel, ListRow, ListRowChevron, ListRowSubtitle, ListRowText, ListRowThumb, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

const specials = [
  { name: "Burrata and charred peach", note: "Basil oil, toasted hazelnuts", price: "€14", photo: "/dishes/burrata.webp", soldOut: false },
  { name: "Beef tartare", note: "Capers, egg yolk, sourdough", price: "€18", photo: "/dishes/tartare.webp", soldOut: false },
  { name: "Tagliatelle with ragù", note: "Sold out for tonight", price: "€19", photo: "/dishes/tagliatelle.webp", soldOut: true },
]

export default function IslandRowsWithSubtitles() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Today's specials</IslandLabel>
      <Island variant="list">
        {specials.map((dish) => (
          <ListRow key={dish.name} done={dish.soldOut} render={dish.soldOut ? undefined : <button type="button" />}>
            <ListRowThumb>
              <img src={dish.photo} alt="" />
            </ListRowThumb>
            <ListRowText>
              <ListRowTitle>{dish.name}</ListRowTitle>
              <ListRowSubtitle>{dish.note}</ListRowSubtitle>
            </ListRowText>
            <ListRowValue>
              {dish.price}
              {!dish.soldOut && <ListRowChevron />}
            </ListRowValue>
          </ListRow>
        ))}
      </Island>
    </div>
  )
}

import { Tag } from "@plumbago/ui/tag"

export default function TagCategories() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Tag variant="slate">Lunch</Tag>
      <Tag variant="sage">Vegan</Tag>
      <Tag variant="sand">Bakery</Tag>
      <Tag variant="clay">Grill</Tag>
      <Tag variant="rose">Dessert</Tag>
      <Tag variant="lilac">Seasonal</Tag>
    </div>
  )
}

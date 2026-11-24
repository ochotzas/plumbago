import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Tag } from "@plumbago/ui/tag"
import { useState } from "react"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 60

const stroke = "fill-none stroke-current"

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={stroke} strokeLinecap="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={stroke} strokeLinecap="round">
      <path d="M12 6v7m0 4.5v.01" />
    </svg>
  )
}

const categories = ["slate", "sage", "sand", "clay", "rose", "lilac"] as const
const initialDiets = ["Vegan", "Gluten free", "Nut free", "Halal"]

function TagContent() {
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Tag variant="neutral">Draft</Tag>
        {categories.map((name) => (
          <Tag key={name} variant={name}>
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </Tag>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Tag variant="success" icon={<CheckIcon />}>
          Paid
        </Tag>
        <Tag variant="warning" icon={<ClockIcon />}>
          Due soon
        </Tag>
        <Tag variant="danger" icon={<AlertIcon />}>
          Overdue
        </Tag>
        <Tag variant="info">New</Tag>
      </div>
    </>
  )
}

function RemovableTags() {
  const [diets, setDiets] = useState(initialDiets)
  return (
    <div className="flex min-h-7 flex-wrap gap-2">
      {diets.map((diet) => (
        <Tag key={diet} variant="sage" onRemove={() => setDiets(diets.filter((item) => item !== diet))}>
          {diet}
        </Tag>
      ))}
      {diets.length === 0 && (
        <button type="button" className="text-footnote font-semibold text-ink-2" onClick={() => setDiets(initialDiets)}>
          Reset tags
        </button>
      )}
    </div>
  )
}

export default function TagDemo() {
  return (
    <Stages>
      <Stage label="On the page">
        <TagContent />
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <TagContent />
      </Stage>
      <Stage label="Removable">
        <RemovableTags />
        <div className="flex flex-wrap gap-2">
          <Tag variant="neutral" onRemove={() => {}}>
            Lunch
          </Tag>
          <Tag variant="clay" onRemove={() => {}}>
            Grill
          </Tag>
          <Tag variant="lilac" onRemove={() => {}}>
            Seasonal
          </Tag>
        </div>
      </Stage>
      <Stage label="In a list row">
        <Island variant="list">
          <ListRow>
            <ListRowText>
              <ListRowTitle>Tasting menu, seven courses</ListRowTitle>
              <ListRowSubtitle>Friday and Saturday</ListRowSubtitle>
            </ListRowText>
            <Tag variant="success" icon={<CheckIcon />}>
              Live
            </Tag>
          </ListRow>
          <ListRow>
            <ListRowText>
              <ListRowTitle>Autumn dessert menu</ListRowTitle>
              <ListRowSubtitle>Starts next week</ListRowSubtitle>
            </ListRowText>
            <Tag variant="warning" icon={<ClockIcon />}>
              Soon
            </Tag>
          </ListRow>
        </Island>
      </Stage>
    </Stages>
  )
}

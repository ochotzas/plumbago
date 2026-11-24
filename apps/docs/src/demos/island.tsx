import { Button } from "@plumbago/ui/button"
import {
  Island,
  IslandLabel,
  ListRow,
  ListRowChevron,
  ListRowIcon,
  ListRowSubtitle,
  ListRowText,
  ListRowThumb,
  ListRowTitle,
  ListRowValue,
} from "@plumbago/ui/island"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 20

const icon = "fill-none stroke-current"

function LeafIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
      <path d="M5 19c3-4 6-7 9-9" />
    </svg>
  )
}

function FlameIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9Z" />
    </svg>
  )
}

function CupIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9Z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M9 3v3m4-3v3" />
    </svg>
  )
}

function DishIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} strokeWidth="1.75" strokeLinecap="round">
      <circle cx="12" cy="13" r="6" />
      <path d="M12 3v2M3 19h18" />
    </svg>
  )
}

export default function IslandDemo() {
  return (
    <Stages>
      <Stage label="List island, rows as links">
        <div>
          <IslandLabel>Menu</IslandLabel>
          <Island variant="list">
            <ListRow render={<a href="#starters" />}>
              <ListRowIcon>
                <LeafIcon />
              </ListRowIcon>
              <ListRowText>
                <ListRowTitle>Starters</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                8<ListRowChevron />
              </ListRowValue>
            </ListRow>
            <ListRow render={<a href="#mains" />}>
              <ListRowIcon>
                <DishIcon />
              </ListRowIcon>
              <ListRowText>
                <ListRowTitle>Mains</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                14
                <ListRowChevron />
              </ListRowValue>
            </ListRow>
            <ListRow render={<a href="#grill" />}>
              <ListRowIcon>
                <FlameIcon />
              </ListRowIcon>
              <ListRowText>
                <ListRowTitle>From the grill</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                6<ListRowChevron />
              </ListRowValue>
            </ListRow>
            <ListRow render={<a href="#drinks" />}>
              <ListRowIcon>
                <CupIcon />
              </ListRowIcon>
              <ListRowText>
                <ListRowTitle>Drinks</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                22
                <ListRowChevron />
              </ListRowValue>
            </ListRow>
          </Island>
        </div>
      </Stage>
      <Stage label="Rows with subtitles, values and a done state">
        <div>
          <IslandLabel>Today's specials</IslandLabel>
          <Island variant="list">
            <ListRow render={<button type="button" />}>
              <ListRowThumb>
                <DishIcon />
              </ListRowThumb>
              <ListRowText>
                <ListRowTitle>Burrata and charred peach</ListRowTitle>
                <ListRowSubtitle>Basil oil, toasted hazelnuts</ListRowSubtitle>
              </ListRowText>
              <ListRowValue>
                €14
                <ListRowChevron />
              </ListRowValue>
            </ListRow>
            <ListRow render={<button type="button" />}>
              <ListRowThumb>
                <FlameIcon />
              </ListRowThumb>
              <ListRowText>
                <ListRowTitle>Grilled sea bream</ListRowTitle>
                <ListRowSubtitle>Fennel, lemon, new potatoes</ListRowSubtitle>
              </ListRowText>
              <ListRowValue>
                €26
                <ListRowChevron />
              </ListRowValue>
            </ListRow>
            <ListRow done render={<button type="button" />}>
              <ListRowThumb>
                <LeafIcon />
              </ListRowThumb>
              <ListRowText>
                <ListRowTitle>Wild mushroom risotto</ListRowTitle>
                <ListRowSubtitle>Sold out for tonight</ListRowSubtitle>
              </ListRowText>
              <ListRowValue>€19</ListRowValue>
            </ListRow>
          </Island>
        </div>
      </Stage>
      <Stage label="Content island">
        <Island className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-footnote font-medium text-ink-2">Covers tonight</span>
            <span className="text-stat font-semibold">86</span>
          </div>
          <p className="max-w-[65ch] text-footnote text-ink-2">
            Secondary buttons pick up the track fill automatically, because the island marks itself as a surface.
          </p>
          <div className="flex gap-3">
            <Button size="sm">Open floor plan</Button>
            <Button size="sm" variant="secondary">
              Export
            </Button>
          </div>
        </Island>
      </Stage>
      <Stage label="Plain rows without a link">
        <div>
          <IslandLabel>Restaurant</IslandLabel>
          <Island variant="list">
            <ListRow>
              <ListRowText>
                <ListRowTitle>Opening hours</ListRowTitle>
              </ListRowText>
              <ListRowValue>12:00 – 23:00</ListRowValue>
            </ListRow>
            <ListRow>
              <ListRowText>
                <ListRowTitle>Tables</ListRowTitle>
              </ListRowText>
              <ListRowValue>18</ListRowValue>
            </ListRow>
          </Island>
        </div>
      </Stage>
    </Stages>
  )
}

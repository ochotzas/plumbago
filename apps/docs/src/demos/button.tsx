import { Button } from "@plumbago/ui/button"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 10

export default function ButtonDemo() {
  return (
    <Stages>
      <Stage label="On the page">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Save changes</Button>
          <Button variant="secondary">Share</Button>
          <Button variant="plain">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </div>
        <Button size="lg" className="w-full sm:max-w-sm">
          Place order
        </Button>
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Add dish</Button>
          <Button size="sm" variant="secondary">
            Duplicate
          </Button>
          <Button size="sm" variant="secondary" disabled>
            Archived
          </Button>
          <Button size="icon-sm" variant="secondary" aria-label="More actions">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round">
              <circle cx="5" cy="12" r="1" />
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
            </svg>
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="md" loading>
            Publishing
          </Button>
          <Button size="md" variant="secondary" loading>
            Saving
          </Button>
        </div>
      </Stage>
    </Stages>
  )
}

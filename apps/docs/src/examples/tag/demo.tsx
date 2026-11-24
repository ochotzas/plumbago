import { Tag } from "@plumbago/ui/tag"
import { Check, Clock, Info, TriangleAlert } from "lucide-react"

export default function TagDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Tag variant="success" icon={<Check strokeWidth={2} aria-hidden="true" />}>
        Paid
      </Tag>
      <Tag variant="warning" icon={<Clock strokeWidth={2} aria-hidden="true" />}>
        Due soon
      </Tag>
      <Tag variant="danger" icon={<TriangleAlert strokeWidth={2} aria-hidden="true" />}>
        Overdue
      </Tag>
      <Tag variant="info" icon={<Info strokeWidth={2} aria-hidden="true" />}>
        New
      </Tag>
      <Tag variant="neutral">Draft</Tag>
    </div>
  )
}

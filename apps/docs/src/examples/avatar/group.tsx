import { Avatar, AvatarGroup } from "@plumbago/ui/avatar"
import { Island } from "@plumbago/ui/island"

export default function AvatarGroupExample() {
  return (
    <div className="flex flex-col items-center gap-6">
      <AvatarGroup>
        <Avatar name="Ana Lima" tone="category" />
        <Avatar name="Jonas Weber" tone="category" />
        <Avatar name="Priya Nair" tone="category" />
      </AvatarGroup>
      <Island className="flex items-center gap-3 py-4">
        <AvatarGroup className="*:ring-surface">
          <Avatar name="Tom Okafor" tone="category" />
          <Avatar name="Lea Martin" tone="category" />
        </AvatarGroup>
        <span className="text-footnote text-ink-2">On shift tonight</span>
      </Island>
    </div>
  )
}

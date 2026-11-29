import { Avatar, AvatarGroup, AvatarGroupCount } from "@plumbago/ui/avatar"
import { Island } from "@plumbago/ui/island"

export default function AvatarGroupExample() {
  return (
    <div className="flex flex-col items-center gap-6">
      <AvatarGroup>
        <Avatar name="Ana Lima" src="/people/ana-lima.webp" />
        <Avatar name="Jonas Weber" tone="category" />
        <Avatar name="Priya Nair" />
        <AvatarGroupCount count={5} />
      </AvatarGroup>
      <Island className="flex items-center gap-3 py-4">
        <AvatarGroup>
          <Avatar size="lg" name="Tom Okafor" src="/people/tom-okafor.webp" />
          <Avatar size="lg" name="Lea Martin" tone="category" />
          <Avatar size="lg" name="Marta Rossi" src="/people/marta-rossi.webp" />
          <AvatarGroupCount size="lg" count={3} />
        </AvatarGroup>
        <span className="text-footnote text-ink-2">On shift tonight</span>
      </Island>
    </div>
  )
}

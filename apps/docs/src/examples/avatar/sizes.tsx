import { Avatar } from "@plumbago/ui/avatar"

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm" name="Priya Nair" />
      <Avatar size="md" name="Tom Okafor" src="/people/tom-okafor.webp" />
      <Avatar size="lg" name="Sam Cohen" tone="category" />
      <Avatar size="xl" name="Ana Lima" src="/people/ana-lima.webp" />
    </div>
  )
}

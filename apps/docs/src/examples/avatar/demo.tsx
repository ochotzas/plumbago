import { Avatar } from "@plumbago/ui/avatar"

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg" name="Marta Rossi" />
      <Avatar size="lg" name="Jonas Weber" tone="category" />
    </div>
  )
}

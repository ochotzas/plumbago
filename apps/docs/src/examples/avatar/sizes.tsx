import { Avatar } from "@plumbago/ui/avatar"

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm" name="Ana Lima" />
      <Avatar size="md" name="Ana Lima" />
      <Avatar size="lg" name="Ana Lima" />
      <Avatar size="xl" name="Ana Lima" />
    </div>
  )
}

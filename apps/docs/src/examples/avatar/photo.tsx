import { Avatar } from "@plumbago/ui/avatar"

export default function AvatarPhoto() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Avatar size="sm" name="Ana Lima" src="/people/ana-lima.webp" />
      <Avatar size="md" name="Jonas Weber" src="/people/jonas-weber.webp" />
      <Avatar size="lg" name="Tom Okafor" src="/people/tom-okafor.webp" />
      <Avatar size="xl" name="Marta Rossi" src="/people/marta-rossi.webp" />
      <Avatar size="lg" name="Lea Martin" src="/people/missing.webp" />
    </div>
  )
}

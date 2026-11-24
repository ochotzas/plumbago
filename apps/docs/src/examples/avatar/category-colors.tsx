import { Avatar } from "@plumbago/ui/avatar"

const staff = ["Ana Lima", "Jonas Weber", "Priya Nair", "Tom Okafor", "Lea Martin", "Sam Cohen"]

export default function AvatarCategoryColors() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {staff.map((name) => (
        <Avatar key={name} size="lg" tone="category" name={name} />
      ))}
    </div>
  )
}

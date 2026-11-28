import { CircleUserRound } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = CircleUserRound

export const aliases = ["profile", "user", "initials"]

export const usage = `import { Avatar } from "@plumbago/ui/avatar"

<Avatar name="Marta Rossi" src="/marta.jpg" />`

export const examples = ["demo", "sizes", "category-colors", "group", "in-list-rows"]

export const notes: ExampleNote[] = [
  { example: "category-colors", text: "the color comes from the name, so it never changes", pointsTo: '[data-slot="avatar"]', align: "start" },
  { example: "group", text: "the ring keeps overlapping faces apart", pointsTo: '[data-slot="avatar-group"]', align: "end" },
]

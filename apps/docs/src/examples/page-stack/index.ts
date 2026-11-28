import { Layers } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Layers

export const aliases = ["navigation stack", "push", "pop", "back", "edge swipe", "page transition", "router", "detail pane"]

export const usage = `import { PageStack, PageSwap } from "@plumbago/ui/page-stack"

const [path, setPath] = useState("/menu")

<PageStack path={path} onBack={() => setPath(parentOf(path))}>
  <Screen path={path} onOpen={setPath} />
</PageStack>

<PageSwap pageKey={dish.slug}>
  <DishDetail dish={dish} />
</PageSwap>`

export const examples = ["demo", "tabs", "list-and-detail"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "open a row, then drag back from the left edge", pointsTo: '[data-slot="page-stack"]', align: "start" },
  { example: "tabs", text: "switching tabs swaps, it doesn't push", pointsTo: '[data-slot="page-stack"]', align: "end" },
]

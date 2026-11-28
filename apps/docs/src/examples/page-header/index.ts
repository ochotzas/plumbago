import { PanelTop } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = PanelTop

export const aliases = ["large title", "collapsing title", "navigation bar", "nav bar", "header", "title"]

export const usage = `import { PageHeader, PageHeaderBar, PageHeaderContext, PageHeaderTitle } from "@plumbago/ui/page-header"

<PageHeader>
  <PageHeaderBar trailing={<Avatar name="Olger C" />} />
  <PageHeaderContext>Tuesday 25 November</PageHeaderContext>
  <PageHeaderTitle>Today</PageHeaderTitle>
  <div className="mx-auto max-w-app px-gutter">{list}</div>
</PageHeader>`

export const examples = ["demo", "with-back", "wide"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "scroll: the title fades out in 34px, the bar frosts", pointsTo: '[class*="overflow-y-auto"]', align: "start" },
  { example: "demo", text: "pull down at the top and the title stretches", pointsTo: '[class*="overflow-y-auto"]', align: "end" },
]

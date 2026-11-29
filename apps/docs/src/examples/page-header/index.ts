import { PanelTop } from "lucide-react"

export const icon = PanelTop

export const aliases = ["large title", "collapsing title", "navigation bar", "nav bar", "header", "title"]

export const usage = `import { PageHeader, PageHeaderBar, PageHeaderContext, PageHeaderTitle } from "@plumbago/ui/page-header"

<PageHeader>
  <PageHeaderBar trailing={<Avatar name="Marta Rossi" src="/people/marta-rossi.webp" />} />
  <PageHeaderContext>Tuesday 25 November</PageHeaderContext>
  <PageHeaderTitle>Today</PageHeaderTitle>
  <div className="mx-auto max-w-app px-gutter">{list}</div>
</PageHeader>`

export const examples = ["demo", "with-back", "with-search", "wide"]

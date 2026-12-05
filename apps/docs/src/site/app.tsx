import { useEffect } from "react"
import { AgentsPage } from "./agents.tsx"
import { ChangelogPage } from "./changelog.tsx"
import { ComponentPage } from "./component-page.tsx"
import { componentNamed, loadComponent } from "./content.ts"
import { CreatePage } from "./create.tsx"
import { CliPage, InstallationPage, ThemingPage } from "./guides.tsx"
import { HomePage } from "./home.tsx"
import { Layout } from "./layout.tsx"
import { NotFoundPage } from "./not-found.tsx"
import { applyHead, pageHead } from "./page-head.ts"
import type { GuidePath } from "./page-paths.ts"
import { PrivacyPage } from "./privacy.tsx"
import { setPagePreparer, usePath } from "./router.tsx"
import { startSmoothScroll } from "./smooth-scroll.ts"

const guidePages: Record<GuidePath, () => React.JSX.Element> = {
  "/": HomePage,
  "/installation": InstallationPage,
  "/theming": ThemingPage,
  "/create": CreatePage,
  "/cli": CliPage,
  "/agents": AgentsPage,
  "/changelog": ChangelogPage,
  "/privacy": PrivacyPage,
}

setPagePreparer(async (path) => {
  const component = path.startsWith("/components/") ? componentNamed(path.slice("/components/".length)) : undefined
  if (component) await loadComponent(component)
})

export function App() {
  const path = usePath()
  useEffect(() => startSmoothScroll(), [])
  useEffect(() => applyHead(pageHead(path, componentNamed)), [path])
  return (
    <Layout>
      <div data-page="">
        <Page key={path} path={path} />
      </div>
    </Layout>
  )
}

function Page({ path }: { path: string }) {
  const Guide = guidePages[path as GuidePath]
  if (Guide) return <Guide />
  const component = path.startsWith("/components/") ? componentNamed(path.slice("/components/".length)) : undefined
  if (component) return <ComponentPage component={component} />
  return <NotFoundPage path={path} />
}

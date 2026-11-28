import { ComponentPage } from "./component-page.tsx"
import { componentNamed, loadComponent } from "./content.ts"
import { CliPage, InstallationPage, NotFoundPage, ThemingPage } from "./guides.tsx"
import { HomePage } from "./home.tsx"
import { Layout } from "./layout.tsx"
import { setPagePreparer, usePath } from "./router.tsx"

const guidePages: Record<string, () => React.JSX.Element> = {
  "/": HomePage,
  "/installation": InstallationPage,
  "/theming": ThemingPage,
  "/cli": CliPage,
}

setPagePreparer(async (path) => {
  const component = path.startsWith("/components/") ? componentNamed(path.slice("/components/".length)) : undefined
  if (component) await loadComponent(component)
})

export function App() {
  const path = usePath()
  return (
    <Layout>
      <div className="[view-transition-name:page]">
        <Page key={path} path={path} />
      </div>
    </Layout>
  )
}

function Page({ path }: { path: string }) {
  const Guide = guidePages[path]
  if (Guide) return <Guide />
  const component = path.startsWith("/components/") ? componentNamed(path.slice("/components/".length)) : undefined
  if (component) return <ComponentPage component={component} />
  return <NotFoundPage />
}

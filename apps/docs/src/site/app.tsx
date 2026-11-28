import { ComponentPage } from "./component-page.tsx"
import { componentNamed } from "./content.ts"
import { CliPage, InstallationPage, NotFoundPage, ThemingPage } from "./guides.tsx"
import { HomePage } from "./home.tsx"
import { Layout } from "./layout.tsx"
import { usePath } from "./router.tsx"

const guidePages: Record<string, () => React.JSX.Element> = {
  "/": HomePage,
  "/installation": InstallationPage,
  "/theming": ThemingPage,
  "/cli": CliPage,
}

export function App() {
  const path = usePath()
  return (
    <Layout>
      <Page key={path} path={path} />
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

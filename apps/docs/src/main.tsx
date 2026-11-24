import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "./site/app.tsx"
import "./index.css"

const root = document.getElementById("root")
if (root)
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

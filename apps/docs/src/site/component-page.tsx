import { SegmentedControlItem, SegmentedControlList, SegmentedControlPanel, SegmentedControlPanels, SegmentedControlRoot } from "@plumbago/ui/segmented-control"
import { Skeleton } from "@plumbago/ui/skeleton"
import { ArrowUpRight } from "lucide-react"
import { type ReactNode, type RefObject, Suspense, use, useEffect, useLayoutEffect, useRef, useState } from "react"
import { CodeBlock } from "./code-block.tsx"
import { type ComponentSummary, componentNamed, type DocsComponent, type Example, loadComponent } from "./content.ts"
import { DocPage, Prose, Section, type TocItem, useScrollToHash } from "./doc-page.tsx"
import { Link } from "./router.tsx"
import { SmoothHeight } from "./smooth-height.tsx"

export function ComponentPage({ component }: { component: ComponentSummary }) {
  const [, ...examples] = component.examples
  const toc: TocItem[] = [
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...(examples.length > 0
      ? [{ id: "examples", title: "Examples" }, ...examples.map((example) => ({ id: example.slug, title: example.title, depth: 2 as const }))]
      : []),
    { id: "api-reference", title: "API reference" },
  ]

  return (
    <DocPage
      title={component.title}
      description={component.description}
      toc={toc}
      actions={
        <Suspense fallback={<Skeleton className="h-9 w-36 rounded-full" />}>
          <BaseUiChips component={component} />
        </Suspense>
      }
    >
      <Suspense fallback={<PageSkeleton />}>
        <ComponentBody component={component} />
      </Suspense>
    </DocPage>
  )
}

function BaseUiChips({ component }: { component: ComponentSummary }) {
  const details = use(loadComponent(component))
  return details.baseUiParts.map((part) => (
    <ExternalChip key={part.href} href={part.href}>
      Base UI {part.name}
    </ExternalChip>
  ))
}

function PageSkeleton() {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Loading">
      <Skeleton className="h-11 w-40 rounded-full" />
      <Skeleton className="h-[240px] rounded-lg sm:h-[360px]" />
    </div>
  )
}

function ComponentBody({ component }: { component: ComponentSummary }) {
  const details = use(loadComponent(component))
  const [preview, ...examples] = details.loadedExamples
  const examplesGridRef = useRef<HTMLDivElement>(null)
  useScrollToHash()
  usePairedFrameHeights(examplesGridRef)
  return (
    <>
      {preview && <ExampleView example={preview} size="large" />}
      <Section id="installation" title="Installation">
        <Installation component={details} />
      </Section>
      {details.usage && (
        <Section id="usage" title="Usage">
          <CodeBlock code={details.usage} />
        </Section>
      )}
      {examples.length > 0 && (
        <Section id="examples" title="Examples">
          <div ref={examplesGridRef} className="grid gap-x-8 gap-y-12 min-[1800px]:grid-cols-2 min-[1800px]:[&>*:last-child:nth-child(odd)]:col-span-2">
            {examples.map((example) => (
              <Section key={example.slug} id={example.slug} title={example.title} level={3}>
                <ExampleView example={example} />
              </Section>
            ))}
          </div>
        </Section>
      )}
      <Section id="api-reference" title="API reference">
        <ApiReference component={details} />
      </Section>
    </>
  )
}

const pairedFramePadding = 80

function usePairedFrameHeights(gridRef: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const contents = Array.from(grid.querySelectorAll<HTMLElement>("[data-example-content]"))
    const frames = Array.from(grid.querySelectorAll<HTMLElement>("[data-example-frame]"))
    const pairUp = () => {
      const twoColumns = getComputedStyle(grid).gridTemplateColumns.split(" ").length === 2
      const heights = contents.map((content) => content.offsetHeight)
      frames.forEach((frame, index) => {
        const partner = heights[index ^ 1]
        if (!twoColumns || partner === undefined) {
          frame.style.removeProperty("--pair-content")
          return
        }
        frame.style.setProperty("--pair-content", `${Math.max(heights[index] ?? 0, partner) + pairedFramePadding}px`)
      })
    }
    const observer = new ResizeObserver(pairUp)
    observer.observe(grid)
    for (const content of contents) observer.observe(content)
    return () => observer.disconnect()
  }, [gridRef])
}

function ExampleView({ example, size = "regular" }: { example: Example; size?: "regular" | "large" }) {
  const frame = size === "large" ? "min-h-[240px] sm:min-h-[360px] sm:p-12" : "min-h-[180px] sm:min-h-[max(240px,var(--pair-content,0px))] sm:p-10"
  const [view, setView] = useState("preview")
  const frameRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const keepDemoLinksInPlace = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null
      if (link && !/^(https?:|mailto:)/.test(link.getAttribute("href") ?? "")) event.preventDefault()
    }
    frame.addEventListener("click", keepDemoLinksInPlace, true)
    return () => frame.removeEventListener("click", keepDemoLinksInPlace, true)
  }, [])
  return (
    <SegmentedControlRoot defaultValue="preview" onValueChange={(value) => setView(String(value))} className="min-w-0 flex-1 gap-3">
      <SegmentedControlList aria-label={`${example.title} view`} className="w-fit">
        <SegmentedControlItem value="preview" className="px-4">
          Preview
        </SegmentedControlItem>
        <SegmentedControlItem value="code" className="px-4">
          Code
        </SegmentedControlItem>
      </SegmentedControlList>
      <SmoothHeight trigger={view}>
        <SegmentedControlPanels>
          <SegmentedControlPanel value="preview" keepMounted className="flex flex-1 flex-col data-hidden:hidden">
            <div
              ref={frameRef}
              data-example-frame
              className={`on-bg flex min-w-0 flex-1 items-center justify-center rounded-lg bg-bg p-5 ring-1 ring-line ring-inset ${frame}`}
            >
              <div data-example-content className="flex w-full min-w-0 justify-center">
                <example.Component />
              </div>
            </div>
          </SegmentedControlPanel>
          <SegmentedControlPanel value="code">
            <CodeBlock code={example.code} collapsible />
          </SegmentedControlPanel>
        </SegmentedControlPanels>
      </SmoothHeight>
    </SegmentedControlRoot>
  )
}

function Installation({ component }: { component: DocsComponent }) {
  const [method, setMethod] = useState("cli")
  const uiDependencies = component.registryDependencies.map(componentNamed).filter((dependency): dependency is ComponentSummary => dependency !== undefined)
  const steps: { title: string; body: ReactNode }[] = [
    {
      title: "Set up Plumbago",
      body: (
        <Prose>
          <p>
            If you haven't yet, run <code>npx plumbago init</code>. It adds the theme and the <code>cn</code> helper the components use.
          </p>
        </Prose>
      ),
    },
    ...(component.packages.length > 0
      ? [{ title: "Install the packages it needs", body: <CodeBlock code={`npm install ${component.packages.join(" ")}`} language="shell" /> }]
      : []),
    ...(uiDependencies.length > 0
      ? [
          {
            title: "Add the components it uses",
            body: (
              <Prose>
                <p>
                  {uiDependencies.map((dependency, index) => (
                    <span key={dependency.name}>
                      {index > 0 && ", "}
                      <Link href={dependency.path} className="font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink">
                        {dependency.title}
                      </Link>
                    </span>
                  ))}
                </p>
              </Prose>
            ),
          },
        ]
      : []),
    { title: "Copy the source", body: <CodeBlock code={component.source} fileName={`components/ui/${component.name}.tsx`} collapsible /> },
    {
      title: "Check the import paths",
      body: (
        <Prose>
          <p>
            The code imports from <code>@/components/ui</code> and <code>@/lib</code>. Change those if your project keeps them elsewhere.
          </p>
        </Prose>
      ),
    },
  ]

  return (
    <SegmentedControlRoot defaultValue="cli" onValueChange={(value) => setMethod(String(value))} className="min-w-0 gap-4">
      <SegmentedControlList aria-label="How to install" className="w-fit">
        <SegmentedControlItem value="cli" className="px-4">
          Command
        </SegmentedControlItem>
        <SegmentedControlItem value="manual" className="px-4">
          Manual
        </SegmentedControlItem>
      </SegmentedControlList>
      <SmoothHeight trigger={method}>
        <SegmentedControlPanels>
          <SegmentedControlPanel value="cli">
            <CodeBlock code={`npx plumbago add ${component.name}`} language="shell" />
          </SegmentedControlPanel>
          <SegmentedControlPanel value="manual">
            <Steps steps={steps} />
          </SegmentedControlPanel>
        </SegmentedControlPanels>
      </SmoothHeight>
    </SegmentedControlRoot>
  )
}

export function Steps({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="flex min-w-0 flex-col">
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex min-w-0 gap-4 pb-8 last:pb-0">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-footnote font-semibold text-ink tabular-nums"
          >
            {index + 1}
          </span>
          {index < steps.length - 1 && <span aria-hidden="true" className="absolute top-10 bottom-2 left-4 w-px -translate-x-1/2 bg-line" />}
          <div className="flex min-w-0 flex-1 flex-col gap-3 pt-1">
            <h3 className="font-semibold text-ink">{step.title}</h3>
            {step.body}
          </div>
        </li>
      ))}
    </ol>
  )
}

function ApiReference({ component }: { component: DocsComponent }) {
  return (
    <Prose>
      {component.baseUiParts.length > 0 ? (
        <p>
          {component.title} wraps{" "}
          {component.baseUiParts.map((part, index) => (
            <span key={part.href}>
              {index > 0 && (index === component.baseUiParts.length - 1 ? " and " : ", ")}
              <a href={part.href} className="font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink">
                Base UI {part.name}
              </a>
            </span>
          ))}{" "}
          and keeps its props, so its docs cover every option and event.
        </p>
      ) : (
        <p>{component.title} is plain React and Tailwind, with no behavior library underneath.</p>
      )}
      <p>
        Every part takes a <code>className</code> string, merged last so yours wins, and carries a <code>data-slot</code> attribute you can style from a parent.
      </p>
    </Prose>
  )
}

function ExternalChip({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-surface pr-3 pl-4 text-[15px] font-semibold text-ink transition-[scale] duration-spring ease-spring active:scale-press"
    >
      {children}
      <ArrowUpRight className="size-4 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
    </a>
  )
}

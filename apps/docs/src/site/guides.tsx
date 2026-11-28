import { Accessibility, FileCode, Palette } from "lucide-react"
import { CodeBlock } from "./code-block.tsx"
import { Steps } from "./component-page.tsx"
import { components } from "./content.ts"
import { DocPage, Prose, Section } from "./doc-page.tsx"
import { componentItems, guides } from "./nav.ts"
import { HB, PencilNote } from "./pencil.tsx"
import { Link } from "./router.tsx"

const guide = (path: string) => guides.find((item) => item.path === path) ?? { title: "", description: "" }

const inlineLink = "font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink"

export function IntroductionPage() {
  const { title } = guide("/")
  return (
    <DocPage
      title={title}
      description="Calm, graphite-toned React components that you copy into your project and own. Built on Base UI and Tailwind CSS v4, styled by the Graphite design system."
      toc={[
        { id: "how-it-works", title: "How it works" },
        { id: "what-you-get", title: "What you get" },
        { id: "components", title: "Components" },
      ]}
      aside={
        <div className="flex items-end gap-2">
          <PencilNote className="pb-14">hi, I'm HB. the scribbles on these pages are mine.</PencilNote>
          <HB className="h-36 w-auto shrink-0" />
        </div>
      }
    >
      <Section id="how-it-works" title="How it works">
        <Prose>
          <p>
            You don't install Plumbago as a dependency. The <code>plumbago</code> command copies a component's source into your project, next to your own code.
            After that it's yours to change.
          </p>
          <p>
            It follows the idea behind shadcn/ui, with a different look. Every component sits on Base UI for keyboard support, focus and screen readers, and
            uses the Graphite tokens for color, type, radius and motion.
          </p>
        </Prose>
      </Section>
      <Section id="what-you-get" title="What you get">
        <div className="on-surface divide-y divide-line overflow-hidden rounded-lg bg-surface">
          {[
            { icon: FileCode, title: "Source you own", body: "Plain TypeScript and Tailwind in components/ui. No wrapper package, no version lock." },
            {
              icon: Accessibility,
              title: "Accessible behavior",
              body: "Base UI handles focus, keyboard and ARIA, so you can change the look without breaking them.",
            },
            { icon: Palette, title: "One calm look", body: "Graphite surfaces, ink for emphasis, soft color only for meaning, one spring for motion." },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4 px-5 py-4">
              <item.icon className="mt-0.5 size-5 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
              <div className="flex min-w-0 flex-col gap-0.5">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-footnote text-ink-2">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="components" title="Components">
        <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
          {componentItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="flex min-w-0 gap-4 rounded-lg bg-surface p-5 transition-[scale] duration-spring ease-spring active:scale-[0.98]"
            >
              <item.icon className="mt-0.5 size-5 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-semibold">{item.title}</span>
                <span className="text-footnote text-ink-2">{item.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </DocPage>
  )
}

export function InstallationPage() {
  const { title, description } = guide("/installation")
  return (
    <DocPage
      title={title}
      description={description}
      toc={[
        { id: "requirements", title: "Requirements" },
        { id: "set-up", title: "Set up" },
        { id: "fonts", title: "Fonts" },
      ]}
    >
      <Section id="requirements" title="Requirements">
        <Prose>
          <p>
            A React 19 project with Tailwind CSS v4 and TypeScript, such as a new Vite app. Plumbago reads your <code>tsconfig.json</code> to find an{" "}
            <code>@/</code> path alias, and uses relative imports when there isn't one.
          </p>
        </Prose>
      </Section>
      <Section id="set-up" title="Set up">
        <Steps
          steps={[
            { title: "Create a project", body: <CodeBlock code="npm create vite@latest my-app -- --template react-ts" language="shell" /> },
            {
              title: "Add Tailwind CSS",
              body: (
                <>
                  <CodeBlock code="npm install tailwindcss @tailwindcss/vite" language="shell" />
                  <Prose>
                    <p>
                      Add the <code>tailwindcss()</code> plugin to <code>vite.config.ts</code> and put <code>@import "tailwindcss";</code> at the top of{" "}
                      <code>src/index.css</code>.
                    </p>
                  </Prose>
                </>
              ),
            },
            {
              title: "Run init",
              body: (
                <>
                  <div data-note="init">
                    <CodeBlock code="npx plumbago init" language="shell" />
                  </div>
                  <PencilNote pointsTo='[data-note="init"] code' className="self-start pl-24 sm:pl-72">
                    the only setup there is. promise.
                  </PencilNote>
                  <Prose>
                    <p>
                      It writes <code>plumbago.json</code>, copies the theme next to your CSS file and imports it, and adds the <code>cn</code> helper.
                    </p>
                  </Prose>
                </>
              ),
            },
            {
              title: "Add components",
              body: (
                <>
                  <div data-note="add">
                    <CodeBlock code="npx plumbago add button sheet" language="shell" />
                  </div>
                  <PencilNote pointsTo='[data-note="add"] code' tilt="right" className="self-start pl-28 sm:pl-96">
                    copies the files in. they're yours now, change anything.
                  </PencilNote>
                </>
              ),
            },
            {
              title: "Use them",
              body: (
                <CodeBlock
                  code={`import { Button } from "@/components/ui/button"

export function App() {
  return <Button>Save changes</Button>
}`}
                />
              ),
            },
          ]}
        />
      </Section>
      <Section id="fonts" title="Fonts">
        <Prose>
          <p>
            The theme uses Figtree and falls back to the system font. <code>init</code> adds this line to the top of your CSS file for you. If you set things up
            by hand, add it above the Tailwind import.
          </p>
        </Prose>
        <CodeBlock code={`@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap");`} language="css" />
      </Section>
    </DocPage>
  )
}

const colorGroups = [
  { title: "Surfaces", tokens: ["bg", "surface", "press", "track", "line"] },
  { title: "Ink", tokens: ["ink", "ink-2", "ink-3", "on-ink"] },
  { title: "Meaning", tokens: ["accent", "success", "warning", "danger"] },
  { title: "Categories", tokens: ["cat-slate", "cat-sage", "cat-sand", "cat-clay", "cat-rose", "cat-lilac"] },
]

const typeScale = [
  { token: "title1", sample: "Tonight’s menu", className: "text-title1 font-bold" },
  { token: "title2", sample: "Starters", className: "text-title2 font-bold" },
  { token: "headline", sample: "Burrata and charred peach", className: "text-headline font-semibold" },
  { token: "body", sample: "Basil oil and toasted hazelnuts.", className: "text-body" },
  { token: "footnote", sample: "Ready in 12 minutes", className: "text-footnote text-ink-2" },
  { token: "caption", sample: "Updated 2 minutes ago", className: "text-caption text-ink-2" },
]

const radii = [
  { token: "sm", value: "8", className: "rounded-sm" },
  { token: "md", value: "14", className: "rounded-md" },
  { token: "lg", value: "22", className: "rounded-lg" },
  { token: "xl", value: "34", className: "rounded-xl" },
  { token: "full", value: "999", className: "rounded-full" },
]

export function ThemingPage() {
  const { title, description } = guide("/theming")
  return (
    <DocPage
      title={title}
      description={description}
      toc={[
        { id: "how-it-works", title: "How it works" },
        { id: "color", title: "Color" },
        { id: "type", title: "Type" },
        { id: "radius", title: "Radius" },
        { id: "dark-mode", title: "Dark mode" },
      ]}
    >
      <Section id="how-it-works" title="How it works">
        <Prose>
          <p>
            <code>plumbago.css</code> defines every token as a <code>--pb-*</code> variable and maps it to a Tailwind utility, so you write{" "}
            <code>bg-surface</code> or <code>text-ink-2</code> instead of raw values. Change a variable and every component follows.
          </p>
        </Prose>
        <CodeBlock
          code={`:root {
  --pb-accent: #3d5f9e;
}

:root[data-theme="dark"] {
  --pb-accent: #9ebef8;
}`}
          language="css"
        />
      </Section>
      <Section id="color" title="Color">
        <Prose>
          <p>
            Surfaces and text are graphite. Emphasis comes from <strong>ink</strong>, not color. Color appears only when it means something: accent for links
            and focus, the status colors for status, categories for labels people pick.
          </p>
        </Prose>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          {colorGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="font-semibold">{group.title}</h3>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-3">
                {group.tokens.map((token) => (
                  <div key={token} className="flex flex-col gap-2">
                    <span className="h-14 rounded-md ring-1 ring-line ring-inset" style={{ background: `var(--pb-${token})` }} />
                    <code className="font-mono text-caption text-ink-2">{token}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="type" title="Type">
        <Prose>
          <p>Figtree, set big and tight for titles. Use at most three sizes on a screen.</p>
        </Prose>
        <div className="flex flex-col rounded-lg bg-surface px-5">
          {typeScale.map((row) => (
            <div key={row.token} className="flex min-w-0 items-baseline gap-6 border-b border-line py-4 last:border-b-0">
              <code className="w-20 shrink-0 font-mono text-caption text-ink-2">{row.token}</code>
              <span className={`min-w-0 truncate ${row.className}`}>{row.sample}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="radius" title="Radius">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {radii.map((radius) => (
            <div key={radius.token} className="flex flex-col gap-2">
              <span className={`h-20 bg-surface ring-1 ring-line ring-inset ${radius.className}`} />
              <code className="font-mono text-caption whitespace-nowrap text-ink-2">
                rounded-{radius.token}
                <span className="text-ink-3"> · {radius.value}</span>
              </code>
            </div>
          ))}
        </div>
      </Section>
      <Section id="dark-mode" title="Dark mode">
        <Prose>
          <p>
            The theme follows the system setting. To choose for the user, set <code>data-theme="light"</code> or <code>data-theme="dark"</code> on the{" "}
            <code>html</code> element. The <code>dark:</code> variant follows the same attribute.
          </p>
        </Prose>
      </Section>
    </DocPage>
  )
}

const commands = [
  {
    id: "init",
    command: "npx plumbago init",
    body: "Sets Plumbago up in a React and Tailwind v4 project: writes plumbago.json, copies the theme next to your Tailwind CSS file and imports it, and adds the cn helper.",
    options: [
      { flag: "--css <path>", body: "Your Tailwind CSS file, when Plumbago can't find it." },
      { flag: "--force", body: "Set up again over an existing plumbago.json." },
    ],
  },
  {
    id: "add",
    command: "npx plumbago add button sheet",
    body: "Copies components into components/ui, with the components and helpers they use, rewrites their imports for your project and installs missing packages. Files you've changed are kept.",
    options: [{ flag: "--overwrite", body: "Replace files you've changed." }],
  },
  {
    id: "list",
    command: "npx plumbago list",
    body: `Shows every component with its description. There are ${components.length} right now.`,
    options: [],
  },
]

const sharedOptions = [
  { flag: "--cwd <path>", body: "Project root. Defaults to the current folder." },
  { flag: "--registry <url>", body: "Read components from another registry, as a URL or a folder." },
  { flag: "--no-install", body: "Print the packages to install instead of installing them." },
]

export function CliPage() {
  const { title, description } = guide("/cli")
  return (
    <DocPage
      title={title}
      description={description}
      toc={[...commands.map((command) => ({ id: command.id, title: command.id })), { id: "options", title: "Options for every command" }]}
    >
      {commands.map((command) => (
        <Section key={command.id} id={command.id} title={command.id}>
          <Prose>
            <p>{command.body}</p>
          </Prose>
          <CodeBlock code={command.command} language="shell" />
          {command.options.length > 0 && <Options options={command.options} />}
          {command.id === "add" && (
            <PencilNote pointsTo='[data-flag="--overwrite"]' className="self-start pt-2 pl-36 sm:pl-48">
              without it, files you've edited are left alone
            </PencilNote>
          )}
        </Section>
      ))}
      <Section id="options" title="Options for every command">
        <Options options={sharedOptions} />
        <Prose>
          <p>
            You can also set <code>PLUMBAGO_REGISTRY</code> instead of passing <code>--registry</code>. See the{" "}
            <Link href="/installation" className={inlineLink}>
              installation guide
            </Link>{" "}
            for a full setup.
          </p>
        </Prose>
      </Section>
    </DocPage>
  )
}

function Options({ options }: { options: { flag: string; body: string }[] }) {
  return (
    <dl className="flex flex-col rounded-lg bg-surface px-5">
      {options.map((option) => (
        <div key={option.flag} className="flex flex-col gap-1 border-b border-line py-3.5 last:border-b-0 sm:flex-row sm:gap-6">
          <dt className="shrink-0 font-mono text-[14px] text-ink sm:w-44">
            <span data-flag={option.flag}>{option.flag}</span>
          </dt>
          <dd className="text-footnote text-ink-2 sm:pt-px">{option.body}</dd>
        </div>
      ))}
    </dl>
  )
}

export function NotFoundPage() {
  return (
    <DocPage
      title="Page not found"
      description="That page doesn't exist. It may have moved when the docs were reorganized."
      toc={[]}
      aside={
        <div className="flex items-end gap-2">
          <PencilNote className="pb-12">someone erased it. wasn't me.</PencilNote>
          <HB pose="shrug" className="h-36 w-auto shrink-0" />
        </div>
      }
    >
      <Prose>
        <p>
          Go to the{" "}
          <Link href="/" className={inlineLink}>
            introduction
          </Link>{" "}
          or press ⌘K to search.
        </p>
      </Prose>
    </DocPage>
  )
}

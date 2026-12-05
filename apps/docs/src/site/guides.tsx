import { CodeBlock } from "./code-block.tsx"
import { Steps } from "./component-page.tsx"
import { components } from "./content.ts"
import { DocPage, Prose, Section } from "./doc-page.tsx"
import { guides } from "./nav.ts"
import { Link } from "./router.tsx"

const guide = (path: string) => guides.find((item) => item.path === path) ?? { title: "", description: "" }

const inlineLink = "font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink"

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
                  <CodeBlock code="npx plumbago init" language="shell" />
                  <Prose>
                    <p>
                      It writes <code>plumbago.json</code>, copies the theme next to your CSS file and imports it, and adds the <code>cn</code> helper. To start
                      with your own accent, grays, corners, density, menus and fonts, make a code on the{" "}
                      <Link href="/create" className={inlineLink}>
                        Create page
                      </Link>{" "}
                      and run <code>npx plumbago init --preset &lt;code&gt;</code> instead.
                    </p>
                  </Prose>
                </>
              ),
            },
            { title: "Add components", body: <CodeBlock code="npx plumbago add button sheet" language="shell" /> },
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
        <Prose>
          <p>
            Working with Claude Code, Cursor or another agent? Give it the Plumbago skill or MCP server so it adds components instead of writing its own. See{" "}
            <Link href="/agents" className={inlineLink}>
              AI agents
            </Link>
            .
          </p>
        </Prose>
      </Section>
      <Section id="fonts" title="Fonts">
        <Prose>
          <p>
            The theme uses Figtree, or the fonts your preset picks for text and headings, and falls back to the system font. <code>init</code> and{" "}
            <code>apply</code> put the matching line at the top of your CSS file for you (the System font needs none). If you set things up by hand, add it
            above the Tailwind import.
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
        <Prose>
          <p>
            Want a different accent, gray tone, corner softness or font? Try them on a real screen on the{" "}
            <Link href="/create" className={inlineLink}>
              Create page
            </Link>{" "}
            and copy one command.
          </p>
        </Prose>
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
          <p>Figtree by default, or your preset's font (and heading font), set big and tight for titles. Use at most three sizes on a screen.</p>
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
        <Prose>
          <p>
            Corners are continuous, like Apple's: the edge eases into the curve instead of meeting a circle at a kink. Where the browser supports{" "}
            <code>corner-shape</code>, every rounded rectangle is a squircle with its radius scaled by 1.82, so <code>rounded-lg</code> draws a 40px squircle
            that looks like a 22px Apple corner. Other browsers draw plain round corners at the listed radius. Circles and capsules (<code>rounded-full</code>)
            stay round. Inside an island, nest smaller radii: inner radius is the outer one minus the padding.
          </p>
        </Prose>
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
      {
        flag: "--preset <code>",
        body: "Start with the look from a preset code, made on the Create page: accent (any color), grays, corners, density, menu style, font and heading font. Without it you get the Graphite defaults.",
      },
      { flag: "--force", body: "Set up again over an existing plumbago.json." },
    ],
  },
  {
    id: "apply",
    command: "npx plumbago apply a0000",
    body: "Restyles a project that already has Plumbago: rewrites the accent, grays, corners, density, menu style and fonts in your copy of the theme, and swaps the font import. Plumbago remembers the code in plumbago.json, so adding the theme again keeps the look.",
    options: [],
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
  {
    id: "skill",
    command: "npx plumbago skill",
    body: "Adds the Plumbago skill for Claude Code to .claude/skills/plumbago, so Claude adds and styles components the Plumbago way. See AI agents.",
    options: [{ flag: "--overwrite", body: "Replace a skill you've changed with the latest one." }],
  },
  {
    id: "mcp",
    command: "npx -y plumbago@latest mcp",
    body: "Runs the MCP server that agents connect to, with tools to list, view and add components. You add it to your agent once; see AI agents.",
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
      toc={[
        ...commands.map((command) => ({ id: command.id, title: command.id })),
        { id: "updating", title: "Updating components" },
        { id: "options", title: "Options for every command" },
      ]}
    >
      {commands.map((command) => (
        <Section key={command.id} id={command.id} title={command.id}>
          <Prose>
            <p>{command.body}</p>
          </Prose>
          <CodeBlock code={command.command} language="shell" />
          {command.options.length > 0 && <Options options={command.options} />}
        </Section>
      ))}
      <Section id="updating" title="Updating components">
        <Prose>
          <p>
            Components don't have versions of their own: once they're copied, they're your files. To pick up fixes from a newer Plumbago, run add again with the
            latest CLI.
          </p>
        </Prose>
        <CodeBlock code="npx plumbago@latest add sheet" language="shell" />
        <Prose>
          <p>
            Files you haven't touched are updated. Files you've changed are kept and listed, so you can compare them with the new version, or replace them with{" "}
            <code>--overwrite</code>. The{" "}
            <Link href="/changelog" className={inlineLink}>
              changelog
            </Link>{" "}
            says what changed in each release.
          </p>
        </Prose>
      </Section>
      <Section id="options" title="Options for every command">
        <Options options={sharedOptions} />
        <Prose>
          <p>
            You can also set <code>PLUMBAGO_REGISTRY</code> instead of passing <code>--registry</code>. See the{" "}
            <Link href="/installation" className={inlineLink}>
              installation guide
            </Link>{" "}
            for a full setup, or make a preset code on the{" "}
            <Link href="/create" className={inlineLink}>
              Create page
            </Link>
            .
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
          <dt className="shrink-0 font-mono text-[14px] text-ink sm:w-44">{option.flag}</dt>
          <dd className="text-footnote text-ink-2 sm:pt-px">{option.body}</dd>
        </div>
      ))}
    </dl>
  )
}

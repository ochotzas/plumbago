import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@plumbago/lib/cn"

export type LinkProps = Omit<useRender.ComponentProps<"a">, "className"> & {
  external?: boolean
  className?: string
}

export function Link({ render, external, className, target, rel, children, ...props }: LinkProps) {
  const opensElsewhere = external ?? target === "_blank"
  const dataAttributes = { "data-slot": "link", "data-external": opensElsewhere ? "" : undefined }
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        ...dataAttributes,
        target,
        rel: rel ?? (target === "_blank" ? "noreferrer" : undefined),
        className: cn(
          "cursor-pointer rounded-xs text-accent underline decoration-accent/40 decoration-1 underline-offset-[3px]",
          "transition-[text-decoration-color] duration-fast ease-out hover:decoration-accent active:decoration-accent",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [-webkit-tap-highlight-color:transparent]",
          className,
        ),
        children: opensElsewhere ? (
          <>
            {children}
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              className="ml-0.5 inline-block size-[0.7em] fill-none stroke-current align-[0.05em]"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 2.5h5.5V8M9.25 2.75 2.5 9.5" />
            </svg>
            {target === "_blank" && <span className="sr-only"> (opens in a new tab)</span>}
          </>
        ) : (
          children
        ),
      },
      props,
    ),
  })
}

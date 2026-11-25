import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@plumbago/lib/cn"

export type LinkProps = Omit<useRender.ComponentProps<"a">, "className"> & {
  className?: string
}

export function Link({ render, className, target, rel, ...props }: LinkProps) {
  const dataAttributes = { "data-slot": "link" }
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
      },
      props,
    ),
  })
}

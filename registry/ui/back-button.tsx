import { cn } from "@plumbago/lib/cn"
import { Button, type ButtonProps } from "@plumbago/ui/button"

export type BackButtonProps = Omit<ButtonProps, "variant" | "size" | "loading">

export function BackButton({ render, nativeButton, className, children = "Back", ...props }: BackButtonProps) {
  return (
    <Button
      data-slot="back-button"
      variant="plain"
      render={render}
      nativeButton={nativeButton ?? (render ? false : undefined)}
      className={cn("-ml-4 gap-0.5 px-2.5 text-[17px]", className)}
      {...props}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="fill-none stroke-current" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12.5 4.5-5.5 5.5 5.5 5.5" />
      </svg>
      {children}
    </Button>
  )
}

import { Avatar as BaseAvatar } from "@base-ui/react/avatar"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

const sizes = {
  sm: "size-7 text-[12px]",
  md: "size-[34px] text-[13px]",
  lg: "size-11 text-[16px]",
  xl: "size-16 text-[22px]",
}

const categoryFills = ["bg-cat-slate-tint", "bg-cat-sage-tint", "bg-cat-sand-tint", "bg-cat-clay-tint", "bg-cat-rose-tint", "bg-cat-lilac-tint"]

export type AvatarSize = keyof typeof sizes

export type AvatarProps = Omit<ComponentProps<typeof BaseAvatar.Root>, "className" | "children"> & {
  name: string
  src?: string
  size?: AvatarSize
  tone?: "ink" | "category"
  className?: string
}

export function initialsOf(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const letters = words.length > 1 ? [words[0], words.at(-1)] : words
  return letters.map((word) => word?.charAt(0).toUpperCase() ?? "").join("")
}

function categoryFillOf(name: string) {
  const hash = [...name].reduce((total, char) => (total * 31 + char.charCodeAt(0)) >>> 0, 7)
  return categoryFills[hash % categoryFills.length]
}

export function Avatar({ name, src, size = "md", tone = "ink", className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root
      data-slot="avatar"
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full align-middle font-semibold select-none",
        sizes[size],
        className,
      )}
      {...props}
    >
      {src && <BaseAvatar.Image data-slot="avatar-image" src={src} alt={name} className="size-full object-cover" />}
      <BaseAvatar.Fallback
        data-slot="avatar-fallback"
        delay={src ? 400 : undefined}
        aria-label={name}
        role="img"
        className={cn("grid size-full place-items-center", tone === "ink" ? "bg-ink text-on-ink" : cn(categoryFillOf(name), "text-ink"))}
      >
        {initialsOf(name)}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  )
}

export type AvatarGroupProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string
}

export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div data-slot="avatar-group" className={cn("flex items-center -space-x-1.5 *:ring-2 *:ring-bg in-[.on-surface]:*:ring-surface", className)} {...props} />
  )
}

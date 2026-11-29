import { Avatar as BaseAvatar } from "@base-ui/react/avatar"
import { cn } from "@plumbago/lib/cn"
import type { ComponentProps } from "react"

const sizes = {
  sm: "size-7 text-caption",
  md: "size-[34px] text-footnote",
  lg: "size-11 text-body",
  xl: "size-16 text-title2",
}

const statusDotSizes = {
  sm: "size-2",
  md: "size-2.5",
  lg: "size-3",
  xl: "right-0.5 bottom-0.5 size-4",
}

const statusFills = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  ink: "bg-ink",
}

const categoryColors = [
  "bg-cat-slate-tint text-cat-slate-text",
  "bg-cat-sage-tint text-cat-sage-text",
  "bg-cat-sand-tint text-cat-sand-text",
  "bg-cat-clay-tint text-cat-clay-text",
  "bg-cat-rose-tint text-cat-rose-text",
  "bg-cat-lilac-tint text-cat-lilac-text",
]

export type AvatarSize = keyof typeof sizes

export type AvatarStatus = keyof typeof statusFills

export type AvatarProps = Omit<ComponentProps<typeof BaseAvatar.Root>, "className" | "children"> & {
  name: string
  src?: string
  size?: AvatarSize
  tone?: "ink" | "category"
  status?: AvatarStatus
  statusLabel?: string
  className?: string
}

export function initialsOf(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const letters = words.length > 1 ? [words[0], words.at(-1)] : words
  return letters.map((word) => word?.charAt(0).toUpperCase() ?? "").join("")
}

function categoryColorsOf(name: string) {
  const hash = [...name].reduce((total, char) => (total * 31 + char.charCodeAt(0)) >>> 0, 7)
  return categoryColors[hash % categoryColors.length]
}

export function Avatar({ name, src, size = "md", tone = "ink", status, statusLabel, className, ...props }: AvatarProps) {
  const label = status && statusLabel ? `${name}, ${statusLabel}` : name
  return (
    <BaseAvatar.Root
      data-slot="avatar"
      className={cn("relative inline-block shrink-0 rounded-full align-middle font-semibold select-none", sizes[size], className)}
      {...props}
    >
      <span className="absolute inset-0 overflow-hidden rounded-full bg-track">
        <BaseAvatar.Fallback
          data-slot="avatar-fallback"
          delay={src ? 400 : undefined}
          aria-label={label}
          role="img"
          className={cn("absolute inset-0 grid place-items-center", tone === "ink" ? "bg-ink text-on-ink" : categoryColorsOf(name))}
        >
          {initialsOf(name)}
        </BaseAvatar.Fallback>
        {src && (
          <BaseAvatar.Image
            data-slot="avatar-image"
            keepMounted
            src={src}
            alt={label}
            className="absolute inset-0 size-full object-cover opacity-100 transition-opacity duration-base ease-out data-error:invisible data-error:opacity-0 data-loading:invisible data-loading:opacity-0"
          />
        )}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full inset-ring-1 inset-ring-line" />
      </span>
      {status && (
        <span
          data-slot="avatar-status"
          data-status={status}
          aria-hidden="true"
          className={cn("absolute right-0 bottom-0 rounded-full ring-2 ring-bg in-[.on-surface]:ring-surface", statusFills[status], statusDotSizes[size])}
        />
      )}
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

export type AvatarGroupCountProps = Omit<ComponentProps<"span">, "className" | "children"> & {
  count: number
  size?: AvatarSize
  className?: string
}

export function AvatarGroupCount({ count, size = "md", className, ...props }: AvatarGroupCountProps) {
  return (
    <span
      data-slot="avatar-group-count"
      role="img"
      aria-label={`${count} more`}
      className={cn("inline-grid shrink-0 place-items-center rounded-full bg-track font-semibold text-ink-2 tabular-nums select-none", sizes[size], className)}
      {...props}
    >
      +{count}
    </span>
  )
}

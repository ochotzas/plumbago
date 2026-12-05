export const guidePaths = ["/", "/installation", "/theming", "/create", "/cli", "/agents", "/changelog", "/privacy"] as const

export type GuidePath = (typeof guidePaths)[number]

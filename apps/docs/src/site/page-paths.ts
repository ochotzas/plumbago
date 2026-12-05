export const guidePaths = ["/", "/installation", "/agents", "/theming", "/create", "/cli", "/changelog", "/privacy"] as const

export type GuidePath = (typeof guidePaths)[number]

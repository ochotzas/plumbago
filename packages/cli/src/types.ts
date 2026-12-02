export type RegistryFileType = "ui" | "lib" | "style"

export type RegistryFile = {
  path: string
  type: RegistryFileType
  content: string
}

export type RegistryItem = {
  name: string
  type: RegistryFileType
  title: string
  description: string
  dependencies: string[]
  registryDependencies: string[]
  files: RegistryFile[]
}

export type RegistryIndexEntry = Omit<RegistryItem, "files">

export type PlumbagoConfig = {
  registry?: string
  css: string
  preset?: string
  paths: { ui: string; lib: string }
  aliases: { ui: string; lib: string }
}

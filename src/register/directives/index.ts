import type { App } from 'vue'

const directives = import.meta.glob('./*.ts', { eager: true, import: 'default' })

export function install(app: App) {
  for (const [path, module] of Object.entries(directives)) {
    const directiveName = path.match(/\/(\w+)\.ts$/)?.[1]
    if (directiveName && module) {
      app.directive(directiveName, module)
    }
  }
}

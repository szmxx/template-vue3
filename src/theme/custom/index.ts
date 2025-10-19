const files = import.meta.glob('./*.scss')
const themeModules: Record<string, () => Promise<any>> = {}
for (const [path, module] of Object.entries(files)) {
  const name = path.match(/\/(\w+)\.scss$/)?.[1] as string
  themeModules[name] = module
}
export default themeModules

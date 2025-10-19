import type { IModule } from '@/types'
import { pathToObject } from '@/locales/utils'

const topFiles = import.meta.glob('./*.json', { eager: true })
const bottomFiles = import.meta.glob('./*/*.json', { eager: true })
const modules: Record<string, any> = {}

for (const [path, module] of Object.entries({ ...topFiles, ...bottomFiles })) {
  const name = path.replace(/^\.\//, '').replace(/\.json$/, '')
  pathToObject(name, (module as IModule).default, modules)
}

export default modules

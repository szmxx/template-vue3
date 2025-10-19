import type { App } from 'vue'
import i18n from '@/locales'
import { install as installRouter } from '@/router'
import { install as installStore } from '@/store'
import { install as installDirectives } from './directives'
import '@/request/index'
import './registerStyle'

export default (app: App) => {
  installRouter(app)
  installStore(app)
  installDirectives(app)
  app.use(i18n)
}

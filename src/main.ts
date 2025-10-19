import { createApp } from 'vue'
import App from '@/App.vue'
import { initLang } from '@/locales'
import register from '@/register'
import { initTheme } from '@/theme'
import './permission'

function renderApp() {
  const app = createApp(App)
  register(app)
  app.mount('#app')
}

function start() {
  Promise.all([
    initLang(),
    initTheme(),
  ]).finally(() => {
    renderApp()
  })
}

start()

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import './assets/theme.css'
import animate from './directives/animateOnScroll'
import countup from './directives/countUp'

loadFonts()

createApp(App)
  .directive('animate', animate)
  .directive('countup', countup)
  .use(router)
  .use(store)
  .use(vuetify)
  .mount('#app')

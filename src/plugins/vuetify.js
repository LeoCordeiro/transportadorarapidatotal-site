import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#0A1F44',
          secondary: '#0EA271',
          background: '#F4F7FB',
          surface: '#FFFFFF',
        }
      }
    }
  }
})

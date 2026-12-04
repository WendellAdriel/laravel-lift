import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import Ascent from './components/Ascent.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-after': () => h(Ascent),
  }),
}

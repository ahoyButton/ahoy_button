import { createApp } from 'vue'
import installElement from './plugins/element'
import installNutUI from './plugins/nutui'
import './plugins/dayjs'
import './assets/iconfont/iconfont.css'
import 'animate.css'
import App from './App.vue'
import pinia from './store'
import i18n from './i18n'
import router from './router'

createApp(App)
    .use(pinia)
    .use(i18n)
    .use(router)
    .use(installElement)
    .use(installNutUI)
    .mount('#app')

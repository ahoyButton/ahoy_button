import { createApp } from 'vue'
import installElement from './plugins/element'
import installNutUI from './plugins/nutui'
import './plugins/dayjs'
import './assets/iconfont/iconfont.css'
import 'animate.css'
import App from './App.vue'
import store from './store'
import i18n from './i18n'
import router from './router'

createApp(App)
    .use(store)
    .use(i18n)
    .use(router)
    .use(installElement)
    .use(installNutUI)
    .mount('#app')

import {
    ActionSheet, Avatar, Backtop, Badge, Button, Cell, Col, Navbar,
    Popup, Row, Switch, Tabbar, TabbarItem
} from '@nutui/nutui'
import '@nutui/icons-vue/dist/style_icon.css'
import '@nutui/nutui/dist/packages/actionsheet/style/css.mjs'
import '@nutui/nutui/dist/packages/avatar/style/css.mjs'
import '@nutui/nutui/dist/packages/backtop/style/css.mjs'
import '@nutui/nutui/dist/packages/badge/style/css.mjs'
import '@nutui/nutui/dist/packages/button/style/css.mjs'
import '@nutui/nutui/dist/packages/cell/style/css.mjs'
import '@nutui/nutui/dist/packages/col/style/css.mjs'
import '@nutui/nutui/dist/packages/navbar/style/css.mjs'
import '@nutui/nutui/dist/packages/popup/style/css.mjs'
import '@nutui/nutui/dist/packages/row/style/css.mjs'
import '@nutui/nutui/dist/packages/switch/style/css.mjs'
import '@nutui/nutui/dist/packages/tabbar/style/css.mjs'
import '@nutui/nutui/dist/packages/tabbaritem/style/css.mjs'
import '@nutui/nutui/dist/packages/toast/style/css.mjs'

export default function installNutUI(app) {
    const components = [
        ActionSheet, Avatar, Backtop, Badge, Button, Cell, Col, Navbar,
        Popup, Row, Switch, Tabbar, TabbarItem
    ]
    components.forEach(component => app.use(component))
}

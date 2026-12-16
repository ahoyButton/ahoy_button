import {
    ElAlert, ElBadge, ElButton, ElCard, ElCol, ElDialog,
    ElDivider, ElDropdown, ElLink,
    ElPopover, ElRow, ElSlider, ElSwitch, ElTag
} from 'element-plus'
import 'element-plus/es/components/alert/style/css'
import 'element-plus/es/components/badge/style/css'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/button-group/style/css'
import 'element-plus/es/components/card/style/css'
import 'element-plus/es/components/col/style/css'
import 'element-plus/es/components/dialog/style/css'
import 'element-plus/es/components/divider/style/css'
import 'element-plus/es/components/dropdown/style/css'
import 'element-plus/es/components/dropdown-item/style/css'
import 'element-plus/es/components/dropdown-menu/style/css'
import 'element-plus/es/components/link/style/css'
import 'element-plus/es/components/notification/style/css'
import 'element-plus/es/components/popover/style/css'
import 'element-plus/es/components/row/style/css'
import 'element-plus/es/components/slider/style/css'
import 'element-plus/es/components/switch/style/css'
import 'element-plus/es/components/tag/style/css'

export default function installElement(app) {
    const components = [
        ElAlert, ElBadge, ElButton, ElCard, ElCol, ElDialog,
        ElDivider, ElDropdown, ElLink,
        ElPopover, ElRow, ElSlider, ElSwitch, ElTag
    ]
    components.forEach(component => app.use(component))
}

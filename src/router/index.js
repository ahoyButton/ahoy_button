import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'Index',
        component: () => import('../views/Index'),
        meta: { keepAlive: true }
    },
    {
        path: '/pc',
        name: 'pc',
        component: () => import('../components/pc/PCApp')
    },
    {
        path: '/mobile',
        name: 'mobile',
        component: () => import('../components/mobile/MobileApp'),
        children: [
            {
                path: 'main',
                component: () => import('../components/mobile/Buttons'),
                meta: { keepAlive: true }
            },
            {
                path: 'playlist',
                component: () => import('../components/mobile/PlayList'),
                meta: { keepAlive: true }
            },
            {
                path: 'aboutUs',
                component: () => import('../components/mobile/AboutUs')
            }
        ]
    }
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})

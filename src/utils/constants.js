export const AUDIO_PREFIX = '/voices/'
export const MUTE_ICON_PATH = '/images/sound-Mute.png'
export const FILLING_ICON_PATH = '/images/sound-filling.png'

export const languages = [
    {
        title: '中文',
        value: 'zh_CN'
    },
    {
        title: 'English',
        value: 'en'
    },
    {
        title: '日本語',
        value: 'ja_JP'
    }
]

export const Authors = [
    'apocelipes'
]
export const Contributors = [
    '宝钟玛琳保护协会'
]

export const tabList = [
    {
        title: {zh_CN: '主页', ja_JP: 'ホーム', en: 'Home'},
        to: '/mobile/main',
        icon: '/images/home.png',
        activeIcon: '/images/home-active.png'
    },
    {
        title: {zh_CN: '播放列表', ja_JP: '再生リスト', en: 'Playlist'},
        to: '/mobile/playlist',
        icon: '/images/playlist.png',
        activeIcon: '/images/playlist-active.png',
        showPlayListSize: true
    },
    {
        title: {zh_CN: '关于我们', ja_JP: '私たちにおいて', en: 'About Us'},
        to: '/mobile/aboutUs',
        icon: '/images/about-us.png',
        activeIcon: '/images/about-us-active.png'
    }
]

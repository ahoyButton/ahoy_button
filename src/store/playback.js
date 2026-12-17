import { defineStore } from 'pinia'

export const usePlaybackStore = defineStore('playback', {
    state: () => ({
        playList: [],
        showPlayListDialog: false,
        volume: 100
    }),
    actions: {
        addToPlayList(item) {
            this.playList.push(item)
        },
        removeFromPlayList(index) {
            this.playList.splice(index, 1)
        },
        removeFromPlayListByPath(path) {
            const target = this.playList.findIndex(item => item.path === path)
            if (target !== -1) {
                this.playList.splice(target, 1)
            }
        },
        clearPlayList() {
            this.playList = []
        },
        openPlayListDialog() {
            this.showPlayListDialog = true
        },
        closePlayListDialog() {
            this.showPlayListDialog = false
        },
        setVolume(volume) {
            this.volume = volume
        }
    }
})

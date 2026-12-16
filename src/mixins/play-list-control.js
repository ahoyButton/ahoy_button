import {CLEAN_ALL_ITEMS} from '@/store/mutation-types'
import {AUDIO_PREFIX} from '@/utils/constants'
import {Player} from '@/utils/player'

export default {
    data() {
        return {
            currentIndex: 0,
            isPlaying: false,
            isPaused: false,
            isLoop: false
        }
    },
    created() {
        this.audio = new Player(AUDIO_PREFIX, this.volume, this.handleOrder)
    },
    beforeUnmount() {
        this.audio.stop()
    },
    methods: {
        handlePlayError(error) {
            // Changing tracks or stopping before play() resolves cancels that request.
            if (error.name === 'AbortError') return
            this.isPlaying = false
            this.isPaused = false
            this.showPlayError(error)
        },
        startPlay() {
            if (this.isPaused) {
                this.handlePause()
                return
            }
            this.currentIndex = 0
            this.handleOrder()
        },
        handleOrder() {
            if (this.listItems.length === 0) {
                return
            }
            if (this.currentIndex >= this.listItems.length) {
                if (!this.isLoop) {
                    this.isPlaying = false
                    return
                }

                this.currentIndex = 0
            }

            this.audio.volume = this.volume
            this.isPlaying = true
            this.audio.play(this.listItems[this.currentIndex].path).catch(this.handlePlayError)
            this.currentIndex++
        },
        handlePause() {
            if (this.isPaused) {
                this.audio.continuePlay().catch(this.handlePlayError)
                this.isPaused = false
                this.isPlaying = true
                return
            } else if (!this.isPlaying && !this.isPaused) {
                // 播放没有开始，暂停无效果
                return
            }

            this.audio.pause()
            this.isPaused = true
            this.isPlaying = false
        },
        handleStop() {
            this.currentIndex = 0
            this.audio.stop()
            this.isPlaying = false
            this.isPaused = false
        },
        handleClean() {
            this.handleStop()
            this.$store.commit(CLEAN_ALL_ITEMS)
        }
    },
    computed: {
        listItems() {
            return this.$store.state.playList
        }
    }
}

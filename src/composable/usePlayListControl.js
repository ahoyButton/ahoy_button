import { onBeforeUnmount, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { usePlaybackStore } from '@/store/playback'
import { AUDIO_PREFIX } from '@/utils/constants'
import { Player } from '@/utils/player'

export function usePlayListControl({ onPlayError = () => {} } = {}) {
    const playbackStore = usePlaybackStore()
    const { playList: listItems, volume } = storeToRefs(playbackStore)
    const currentIndex = ref(0)
    const isPlaying = ref(false)
    const isPaused = ref(false)
    const isLoop = ref(false)

    function handlePlayError(error) {
        // Changing tracks or stopping before play() resolves cancels that request.
        if (error.name === 'AbortError') return
        isPlaying.value = false
        isPaused.value = false
        onPlayError(error)
    }

    function handleOrder() {
        if (listItems.value.length === 0) {
            return
        }
        if (currentIndex.value >= listItems.value.length) {
            if (!isLoop.value) {
                isPlaying.value = false
                return
            }

            currentIndex.value = 0
        }

        audio.volume = volume.value
        isPlaying.value = true
        audio.play(listItems.value[currentIndex.value].path).catch(handlePlayError)
        currentIndex.value++
    }

    function startPlay() {
        if (isPaused.value) {
            handlePause()
            return
        }
        currentIndex.value = 0
        handleOrder()
    }

    function handlePause() {
        if (isPaused.value) {
            audio.continuePlay().catch(handlePlayError)
            isPaused.value = false
            isPlaying.value = true
            return
        } else if (!isPlaying.value && !isPaused.value) {
            // 播放没有开始，暂停无效果
            return
        }

        audio.pause()
        isPaused.value = true
        isPlaying.value = false
    }

    function handleStop() {
        currentIndex.value = 0
        audio.stop()
        isPlaying.value = false
        isPaused.value = false
    }

    function handleClean() {
        handleStop()
        playbackStore.clearPlayList()
    }

    const audio = new Player(AUDIO_PREFIX, volume.value, handleOrder)

    onBeforeUnmount(() => {
        audio.stop()
    })

    return {
        currentIndex,
        isPlaying,
        isPaused,
        isLoop,
        listItems,
        startPlay,
        handlePause,
        handleStop,
        handleClean
    }
}

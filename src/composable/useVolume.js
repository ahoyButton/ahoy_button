import { storeToRefs } from 'pinia'
import { usePlaybackStore } from '@/store/playback'

export function useVolume() {
    const playbackStore = usePlaybackStore()
    const { volume } = storeToRefs(playbackStore)

    return {
        volume
    }
}

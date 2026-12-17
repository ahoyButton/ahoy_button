import {usePlaybackStore} from '@/store/playback'

export default {
    computed: {
        volume: {
            get: function () {
                return usePlaybackStore().volume
            },
            set: function (value) {
                usePlaybackStore().setVolume(value)
            }
        }
    }
}

<template>
    <div v-touch:swipeleft="showDelete" v-touch:swiperight="hideDelete">
        <nut-cell center :title="props.title" class="play-item">
            <template #link>
                <transition name="slip-delete">
                    <nut-button v-if="showIcon" class="slider" type="primary" @click="delItem(props.path)">
                        {{$t('playList.delete')}}
                    </nut-button>
                </transition>
            </template>
        </nut-cell>
    </div>
</template>

<script setup>
import { onBeforeUnmount, onDeactivated, ref } from 'vue'
import { usePlaybackStore } from '@/store/playback'
import vTouch from '@/directives/touch'

const props = defineProps({
    title: {
        type: String,
        required: true
    },
    path: {
        type: String,
        required: true
    }
})

const playbackStore = usePlaybackStore()
const showIcon = ref(false)
const timeoutId = ref(null)

function clearTimeoutId() {
    if (timeoutId.value !== null) {
        clearTimeout(timeoutId.value)
        timeoutId.value = null
    }
}

function showDelete() {
    clearTimeoutId()
    showIcon.value = true
    timeoutId.value = setTimeout(hideDelete, 3000)
}

function hideDelete() {
    clearTimeoutId()
    showIcon.value = false
}

function delItem(path) {
    hideDelete()
    playbackStore.removeFromPlayListByPath(path)
}

onBeforeUnmount(clearTimeoutId)
onDeactivated(hideDelete)
</script>

<style lang="scss" scoped>
.play-item {
    width: auto;
    min-height: 48px;
    overflow: hidden;
    padding-right: 0;
    margin: 0 10px;
}

.slider {
    margin: 0;
    padding: 0 10px;
    position: absolute;
    right: 0;
}

.slip-delete-enter-active, .slip-delete-leave-active {
    transition: transform 0.3s linear;
}

.slip-delete-enter-from, .slip-delete-leave-to {
    transform: translateX(100%);
}
</style>

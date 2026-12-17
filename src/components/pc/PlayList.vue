<template>
    <el-dialog :model-value="show" center
               @update:model-value="handleClose"
               :show-close="false"
               style="--el-dialog-padding-primary: 0px"
               modal-class="play-list-dialog-overlay">
        <template #header="{ close, titleId }">
            <div class="play-list-title">
                <span :id="titleId">
                    {{titleInfo}}
                </span>
                <el-button class="close-btn"
                           circle
                           @click="close">
                    <template #icon><Close /></template>
                </el-button>
            </div>
        </template>
        <div class="play-list-content">
            <el-alert v-if="isError" show-icon
                      class="err-bar"
                      type="error"
                      :title="$t('playList.error')"
                      :description="errMsg"
                      @close="isError = false">
            </el-alert>
            <el-row>
                <span class="current-list-title">
                    {{$t('playList.currentList')}}:
                </span>
            </el-row>
            <el-row class="play-list">
                <el-tag color="#c16275" closable
                        class="play-list-item"
                        effect="dark"
                        v-for="(item, index) in listItems" :key="index"
                        @close="removeItem(index)">
                    {{item.name.lang[lang]}}
                </el-tag>
            </el-row>
            <el-row>
                <el-switch v-model="isLoop"
                           :active-text="$t('playList.loopMode')"
                           style="margin-bottom: 10px">
                </el-switch>
            </el-row>
            <el-row>
                <el-button-group>
                  <el-button type="primary" @click="startPlay"
                             :disabled="isPlayListEmpty">
                      <template #icon><VideoPlay /></template>
                      {{$t('playList.play')}}
                  </el-button>
                  <el-button type="warning" @click="handlePause"
                             :disabled="isPlayListEmpty">
                      <template #icon><VideoPause /></template>
                      {{$t('playList.pause')}}
                  </el-button>
                  <el-button type="info" @click="handleStop"
                             :disabled="isPlayListEmpty">
                      <template #icon><SwitchButton /></template>
                      {{$t('playList.stop')}}
                  </el-button>
                  <el-button type="danger" @click="handleClean"
                             :disabled="isPlayListEmpty">
                      <template #icon><Delete /></template>
                      {{$t('playList.clear')}}
                  </el-button>
                </el-button-group>
            </el-row>
        </div>
    </el-dialog>
</template>

<script setup>
import { computed, onDeactivated, ref } from 'vue'
import { Close, Delete, SwitchButton, VideoPause, VideoPlay } from '@element-plus/icons-vue'
import { usePlaybackStore } from '@/store/playback'
import { useI18n } from '@/composable/useI18n'
import { usePlayListControl } from '@/composable/usePlayListControl'

const { t, lang } = useI18n()
const playbackStore = usePlaybackStore()
const isError = ref(false)
const errMsg = ref('')

function handleClose() {
    playbackStore.closePlayListDialog()
}

function showPlayError(error) {
    isError.value = true
    errMsg.value = error.toString()
}

const {
    currentIndex,
    isPlaying,
    listItems,
    isLoop,
    startPlay,
    handlePause,
    handleStop,
    handleClean
} = usePlayListControl({ onPlayError: showPlayError })

function removeItem(index) {
    if (index < currentIndex.value) {
        currentIndex.value -= 1
    }
    playbackStore.removeFromPlayList(index)
}

const titleInfo = computed(() => {
    if (isError.value) {
        return t('playList.error')
    }

    const prefix = t('playList.dialogTitle')
    const currentTotal = t('playList.currentTotal')
    const title = currentTotal.replace('%d', listItems.value.length.toString())
    if (isPlaying.value) {
        // index在play后被立即+1,无需重复
        const currentPlayingInfo = t('playList.currentPlayingInfo')
        const idx = currentIndex.value === 0 ? 1 : currentIndex.value
        return `${prefix}（${title} - ${currentPlayingInfo.replace('%d', idx.toString())}）`
    }

    return `${prefix}（${title}）`
})
const show = computed(() => playbackStore.showPlayListDialog)
const isPlayListEmpty = computed(() => playbackStore.playList.length === 0)

onDeactivated(() => {
    // A cached dialog must release its scroll lock when leaving the PC view.
    if (show.value) handleClose()
})
</script>

<style lang="scss" scoped>
@use '../../styles/variables' as *;

:global(.play-list-dialog-overlay .el-overlay-dialog) {
  background: rgba(255, 255, 255, 0.45);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  backdrop-filter: blur(13.0px);
  -webkit-backdrop-filter: blur(13.0px);
  border-radius: 10px;
}

.play-list-content {
    padding: 35px 25px 30px;
}

.err-bar {
    margin-top: -20px;
}

.play-list-title {
    background-color: $ahoy-primary-color;
    padding: 20px 52px 10px;
    font-size: 25px;
    color: $ahoy-text-color;
    position: relative;
}

.close-btn {
    font-size: $normal-text-font-size;
    color: $ahoy-text-color;
    background-color: $ahoy-primary-color;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 20px;
    border: 0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.current-list-title {
    display: block;
    font-size: $normal-text-font-size;
    margin-bottom: 10px;
    margin-top: 10px;
}

.play-list {
    margin: 10px 0 40px;
    max-height: 300px;
    overflow-y: auto;
}

.play-list-item {
    height: 32px;
    padding: 0 10px;
    color: $ahoy-text-color;
    font-size: $normal-text-font-size;
    margin-right: 20px;
    border: 1px solid $ahoy-primary-color;
    margin-bottom: 10px;
}

.el-button-group .el-button {
    height: 42px;
    padding: 12px 20px;
    font-size: $small-font-size;
}
</style>

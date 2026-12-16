<template>
    <div class="mobile-play-list">
        <nut-row class="play-list-info-row" style="margin-top: 5px">
            <nut-col :span="24" style="text-align: center;">
                <span>
                    {{$t('playList.dialogTitle')}}
                </span>
            </nut-col>
        </nut-row>
        <nut-row class="play-list-info-row" style="margin-top: 1em">
            <nut-col :span="24" class="play-list-btn-panel">
                <nut-button class="play-list-btn play-btn"
                            @click="startPlay">
                    {{$t('playList.play')}}
                </nut-button>
                <nut-button class="play-list-btn pause-btn"
                            @click="handlePause">
                    {{$t('playList.pause')}}
                </nut-button>
                <nut-button class="play-list-btn stop-btn"
                            @click="handleStop">
                    {{$t('playList.stop')}}
                </nut-button>
                <nut-button class="play-list-btn clear-btn"
                            @click="handleClean">
                    {{$t('playList.clear')}}
                </nut-button>
            </nut-col>
        </nut-row>
        <nut-row class="play-list-info-row" style="margin-top: 1em;margin-bottom: 0.5em">
            <nut-col :span="24">
                {{$t('playList.currentList')}}
            </nut-col>
        </nut-row>
        <nut-row class="play-list-info-row">
            <nut-col :span="24">
                <div class="play-list-mode-switch">
                    <nut-switch v-model="isLoop"></nut-switch>
                    <span style="margin-left: 5px">
                        {{$t('playList.loopMode')}}
                    </span>
                </div>
            </nut-col>
        </nut-row>
        <div>
            <PlayListItem v-for="(item,index) in listItems"
                      :key="index"
                      :title="item.name.lang[lang]"
                      :path="item.path">
            </PlayListItem>
        </div>
    </div>
</template>

<script>
    import PlayListItem from './PlayListItem'
    import PlayListControlMixin from '@/mixins/play-list-control'
    import GetVolumeMixin from '@/mixins/get-volume'
    import GetLangMixin from '@/mixins/get-lang'
    import {showToast} from '@nutui/nutui'

    export default {
        name: "PlayList",
        mixins: [
            PlayListControlMixin,
            GetVolumeMixin,
            GetLangMixin
        ],
        components: {
            PlayListItem
        },
        methods: {
            showPlayError() {
                showToast.fail(this.$t('playList.error'))
            }
        }
    }
</script>

<style lang="scss" scoped>
@use '../../styles/variables' as *;

.play-list-btn-panel {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
}

.play-list-btn {
    --nut-button-default-color: #{$ahoy-text-color};
    --nut-button-border-width: 0;
    padding: 0 10px;
}

.play-list-info-row {
    display: block;
    width: auto;
    margin: 0 10px;
}

.play-list-mode-switch {
    --nut-switch-width: 34px;
    --nut-switch-height: 18px;
    --nut-switch-inside-width: 14px;
    --nut-switch-inside-height: 14px;
    --nut-switch-inside-close-transform: translateX(2px);
    --nut-switch-inside-open-transform: translateX(18px);
    margin-bottom: 1em;
    font-size: 0.5em;
}

.play-btn {
    --nut-button-default-bg-color: #409eff;
}

.pause-btn {
    --nut-button-default-bg-color: #ebb563;
}

.stop-btn {
    --nut-button-default-bg-color: gray;
}

.clear-btn {
    --nut-button-default-bg-color: #f78989;
}
</style>

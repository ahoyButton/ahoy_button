<template>
    <div>
        <nut-row type="flex" class="mobile-btn-panel-title">
            <nut-col :span="24">{{$t('buttons.mainTitle')}}</nut-col>
        </nut-row>
        <nut-row type="flex" style="margin-bottom: 2rem;">
            <nut-col :span="24"
                     style="text-align: center">
                <nut-switch v-model="isListMode">
                </nut-switch>
                <span style="margin-left: 1rem">
                    {{$t('buttons.playListMode')}}
                </span>
            </nut-col>
        </nut-row>

        <el-card v-for="(group, index) in btnGroups" :key="index" class="group">
            <template #header>
                <nut-badge value="NEW" :hidden="!group.isNew">
                    <span style="font-size: 1.5rem;">{{group.group_name.lang[lang]}}</span>
                </nut-badge>
            </template>
            <nut-row type="flex" flex-wrap="wrap">
                <nut-badge value="NEW" :hidden="!btn.isNew"
                           v-for="(btn, i) in group.buttons"
                           :key="i" style="margin-top: 0.5em"
                           :right="24">
                    <nut-button class="sound-btn" @click="play(btn)">
                        {{btn.name.lang[lang]}}
                    </nut-button>
                </nut-badge>
            </nut-row>
        </el-card>
    </div>
</template>

<script>
    import {useButtonStore} from '@/store/buttons'
    import {usePlaybackStore} from '@/store/playback'
    import {Player} from '@/utils/player'
    import {AUDIO_PREFIX} from '@/utils/constants'
    import {showToast} from '@nutui/nutui'
    import GetVolumeMixin from '@/mixins/get-volume'

    export default {
        name: "Buttons",
        mixins: [GetVolumeMixin],
        data() {
            return {
                isListMode: false,
                sourcePrefix: AUDIO_PREFIX
            }
        },
        computed: {
            lang() {
                return this.$i18n.locale
            },
            btnGroups() {
                return useButtonStore().btnGroups
            },
            egg() {
                return useButtonStore().egg
            }
        },
        methods: {
            async play(item) {
                if (this.isListMode) {
                    usePlaybackStore().addToPlayList(item)
                }
                const player = new Player(this.sourcePrefix, this.volume)
                try {
                    await player.play(item.path)
                } catch {
                    showToast.fail(this.$t('playList.error'))
                }
            }
        }
    }
</script>

<style lang="scss" scoped>
@use '../../styles/variables' as *;

.mobile-btn-panel-title {
    text-align: center;
    font-size: 2rem
}

.sound-btn {
    margin-bottom: 0.5rem;
    margin-right: 0.5rem;
    max-width: calc(100% - 0.5rem);
    min-height: 38px;
    height: auto;
    padding: 0.5em 1em;
    display: inline-flex;
    align-items: center;
    line-height: 1.4;
    overflow-wrap: anywhere;
    --nut-button-default-bg-color: #{$ahoy-primary-color};
    --nut-button-default-color: #{$ahoy-text-color};
    --nut-button-border-width: 0;
}

.group {
    margin: 0.5rem;
}
</style>

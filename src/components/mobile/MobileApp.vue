<template>
    <div style="height: 100%" v-touch:swipeup="showTab" v-touch:swipedown="closeTab">
        <nut-navbar class="mobile-nav"
                    :title="$t('buttons.mainTitle')"
                    left-show
                    @click-back="back"
                    @click-right="showSettings = !showSettings">
            <template #right>
                <span class="mobile-nav-more">•••</span>
            </template>
        </nut-navbar>

        <div id="mobile-view" class="view">
            <router-view v-slot="{ Component }">
                <keep-alive>
                    <component :is="Component" />
                </keep-alive>
            </router-view>
        </div>

        <nut-backtop el-id="mobile-view" :distance="20"></nut-backtop>

        <nut-popup position="left"
                   v-model:visible="showSettings"
                   :z-index="2001"
                   :style="{width: '75%', height: '100%'}"
                   @close="showLangSwitchMenu = false">
            <nut-cell center title="Marine Ch. 宝鐘マリン"
                      @click="see(YTB_URL)">
                <template #icon>
                    <nut-avatar bg-color="#fff" size="large">
                        <img src="/images/youtube.png" alt="YouTube">
                    </nut-avatar>
                </template>
            </nut-cell>
            <nut-cell center title="@houshoumarine"
                      @click="see(TWT_URL)">
                <template #icon>
                    <nut-avatar bg-color="#fff" size="large">
                        <img src="/images/Twitter.png" alt="Twitter">
                    </nut-avatar>
                </template>
            </nut-cell>
            <nut-cell center :title="$t('header.helpUsImprove')"
                      @click="see(PROJECT_REPO_URL)">
                <template #icon>
                    <nut-avatar bg-color="#fff" size="large">
                        <img src="/images/github.png" alt="GitHub">
                    </nut-avatar>
                </template>
            </nut-cell>
            <nut-cell center>
                <template #title>
                    <div style="display: flex;align-items: center;">
                        <el-slider v-model="volume"
                                   :show-tooltip="false"
                                   style="margin-right: 0.5em;width: 80%;">
                        </el-slider>
                        <span style="margin: 0 0.5em">{{volume}}</span>
                    </div>
                </template>
                <template #icon>
                    <nut-avatar size="large" bg-color="#fff" @click="setMute">
                        <img :src="soundControlIcon" alt="Volume">
                    </nut-avatar>
                </template>
            </nut-cell>
            <nut-cell center :title="currentLang"
                      @click="showLangSwitchMenu = !showLangSwitchMenu">
                <template #icon>
                    <nut-avatar bg-color="#fff" size="large">
                        <img src="/images/earth.png" alt="Language">
                    </nut-avatar>
                </template>
            </nut-cell>
        </nut-popup>
        <nut-action-sheet v-model:visible="showLangSwitchMenu"
                          :menu-items="languages"
                          option-tag="title"
                          :choose-tag-value="currentLang"
                          :z-index="2010"
                          @choose="switchLang">
        </nut-action-sheet>

        <transition enter-active-class="animate__animated animate__fadeInUp"
                    leave-active-class="animate__animated animate__fadeOutDown">
            <nut-tabbar v-show="showTabBar" class="mobile-tabbar"
                        :model-value="$route.path"
                        active-color="#f0250f"
                        unactive-color="#848484"
                        @tab-switch="handleSwitch">
                <nut-tabbar-item v-for="tab in tabList"
                                 :key="tab.to"
                                 :name="tab.to"
                                 :tab-title="tab.title[lang]"
                                 :to="tab.to"
                                 :value="tab.showPlayListSize ? playListSize : undefined">
                    <template #icon="{ active }">
                        <img class="tab-icon" :src="active ? tab.activeIcon : tab.icon" alt="">
                    </template>
                </nut-tabbar-item>
            </nut-tabbar>
        </transition>
    </div>
</template>

<script>
    import {
        FILLING_ICON_PATH,
        languages,
        MUTE_ICON_PATH,
        tabList
    } from '@/utils/constants'
    import GetVolumeMixin from '@/mixins/get-volume'
    import GetLangMixin from '@/mixins/get-lang'
    import TouchEventMixin from '@/mixins/touch-event'
    import {usePlaybackStore} from '@/store/playback'
    import {YTB_URL, TWT_URL, PROJECT_REPO_URL} from '@/utils/urls'

    export default {
        name: "MobileApp",
        mixins: [
            GetVolumeMixin,
            GetLangMixin,
            TouchEventMixin
        ],
        data() {
            return {
                showSettings: false,
                languages,
                showLangSwitchMenu: false,
                tabList,
                showTabBar: false,
                timeoutHandle: null,
                YTB_URL,
                TWT_URL,
                PROJECT_REPO_URL
            }
        },
        deactivated() {
            this.closeTab()
            this.showSettings = false
            this.showLangSwitchMenu = false
        },
        beforeUnmount() {
            this.clearTimeoutHandle()
        },
        methods: {
            back() {
                this.$router.back()
            },
            see(src, target = '_blank') {
                window.open(src, target)
            },
            switchLang(item) {
                this.$i18n.locale = item.value
            },
            setMute() {
                this.volume = this.volume ? 0 : 100
            },
            handleSwitch() {
                this.clearTimeoutHandle()
                this.timeoutHandle = setTimeout(() => {
                    this.showTabBar = false
                }, 100)
            },
            showTab() {
                this.clearTimeoutHandle()
                this.showTabBar = true
                this.timeoutHandle = setTimeout(() => {
                    this.showTabBar = false
                }, 5000)
            },
            closeTab() {
                this.clearTimeoutHandle()
                this.showTabBar = false
            },
            clearTimeoutHandle() {
                if (this.timeoutHandle !== null) {
                    clearTimeout(this.timeoutHandle)
                    this.timeoutHandle = null
                }
            }
        },
        computed: {
            currentLang() {
                return languages.find(item => item.value === this.lang)?.title
            },
            soundControlIcon() {
                if (this.volume) {
                    return FILLING_ICON_PATH
                }

                return MUTE_ICON_PATH
            },
            playListSize() {
                return usePlaybackStore().playList.length
            }
        }
    }
</script>

<style lang="scss" scoped>
@use '../../styles/variables' as *;
@use '../../styles/mixins' as *;

.mobile-nav {
    @include stickyHeader;
    --nut-navbar-background: #{$ahoy-primary-color};
    --nut-navbar-color: #{$ahoy-text-color};
    --nut-navbar-box-shadow: 0 3px 4px -1px #333;
    --nut-navbar-height: 40px;
    --nut-navbar-title-font: 16px;
}

.mobile-nav-more {
    color: $ahoy-text-color;
    font-size: 16px;
}

.mobile-tabbar {
    position: fixed;
    z-index: 888;
    bottom: 0;
    left: 0;
    width: 100%;
    --nut-tabbar-height: 68px;
    --nut-tabbar-item-text-font-size: 12px;
}

.tab-icon {
    display: block;
    width: 30px;
    height: 30px;
}

.view {
    width: 100%;
    height: calc(100% - 40px);
    overflow-y: auto;
}
</style>

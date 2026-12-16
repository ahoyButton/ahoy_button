<template>
    <div v-touch:swipeleft="showDelete" v-touch:swiperight="hideDelete">
        <nut-cell center :title="title" class="play-item">
            <template #link>
                <transition name="slip-delete">
                    <nut-button v-if="showIcon" class="slider" type="primary" @click="delItem(path)">
                        {{$t('playList.delete')}}
                    </nut-button>
                </transition>
            </template>
        </nut-cell>
    </div>
</template>

<script>
    import {REMOVE_ORDER_BY_PATH} from '@/store/mutation-types'
    import TouchEventMixin from '@/mixins/touch-event'

    export default {
        name: "PlayListItem",
        mixins: [TouchEventMixin],
        props: {
            title: {
                type: String,
                required: true
            },
            path: {
                type: String,
                required: true
            }
        },
        data() {
            return {
                showIcon: false,
                timeoutId: null
            }
        },
        beforeUnmount() {
            this.clearTimeoutId()
        },
        deactivated() {
            this.hideDelete()
        },
        methods: {
            showDelete() {
                this.clearTimeoutId()
                this.showIcon = true
                this.timeoutId = setTimeout(this.hideDelete, 3000)
            },
            hideDelete() {
                this.clearTimeoutId()
                this.showIcon = false
            },
            delItem(path) {
                this.hideDelete()
                this.$store.commit(REMOVE_ORDER_BY_PATH, path)
            },
            clearTimeoutId() {
                if (this.timeoutId !== null) {
                    clearTimeout(this.timeoutId)
                    this.timeoutId = null
                }
            }
        }
    }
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

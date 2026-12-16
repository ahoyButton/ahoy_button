<template>
    <div id="start-page">
        <div class="start-panel">
            <span class="main-title">{{$t('buttons.mainTitle')}}</span>
            <div class="git-btn-group">
                <GithubButtons />
            </div>
            <div class="device-buttons">
                <nut-button shape="square" style="background-color: #eecbb8"
                            @click="openPage('/pc')">PC</nut-button>
                <nut-button shape="square" @click="openPage('/mobile/main')">Mobile</nut-button>
            </div>
        </div>
    </div>
</template>

<script>
import GithubButtons from '@/components/GithubButtons.vue'
import { isMobile } from '@/utils/utils'

export default {
    name: 'Index',
    components: { GithubButtons },
    mounted() {
        this.redirectTimer = setTimeout(() => {
            this.openPage(isMobile() ? '/mobile/main' : '/pc')
        }, 3000)
    },
    deactivated() {
        clearTimeout(this.redirectTimer)
    },
    methods: {
        openPage(path) {
            clearTimeout(this.redirectTimer)
            this.$router.push(path)
        }
    }
}
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;

#start-page {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: $ahoy-primary-color;
}

.start-panel {
    text-align: center;
    max-width: 100%;
}

.main-title {
    font-size: 3rem;
    color: $ahoy-text-color;
}

.git-btn-group {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 20px;
}

.device-buttons {
    display: flex;
    word-break: keep-all;

    .nut-button {
        flex: 1;
    }
}
</style>

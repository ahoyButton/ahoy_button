<template>
  <router-view v-slot="{ Component }">
      <transition name="switch-page"
                  enter-active-class="animate__animated animate__zoomIn">
          <keep-alive>
              <component :is="Component" />
          </keep-alive>
      </transition>
  </router-view>
</template>

<script setup>
import { useI18n } from '@/composable/useI18n'

const { locale } = useI18n()

function getUserLang() {
    const lang = navigator.language.toLowerCase().substr(0, 2)
    switch (lang) {
    case 'zh':
        return 'zh_CN'
    case 'ja':
        return 'ja_JP'
    default:
        return 'en'
    }
}

locale.value = getUserLang()
</script>

<style lang="scss">
    @use "styles/mixins" as *;

    html,body,#app {
        @include fullSize;
    }
</style>

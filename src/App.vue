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

<script>
export default {
    name: 'app',
    created() {
        this.$i18n.locale = this.getUserLang()
    },
    methods: {
        getUserLang() {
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
    }
}
</script>

<style lang="scss">
    @use "styles/mixins" as *;

    html,body,#app {
        @include fullSize;
    }
</style>

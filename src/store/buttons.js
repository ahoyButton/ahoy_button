import { defineStore } from 'pinia'
import buttonData from '@/assets/voices.json'

function getButtonState() {
    const eggIndex = buttonData.findIndex((group) => group.egg)

    return {
        btnGroups: buttonData.filter((_, index) => index !== eggIndex),
        egg: eggIndex === -1 ? {} : buttonData[eggIndex]
    }
}

export const useButtonStore = defineStore('buttons', {
    state: getButtonState
})

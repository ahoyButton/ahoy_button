import { computed } from 'vue'
import { Authors, Contributors } from '@/utils/constants'
import { genMessage } from '@/utils/utils'

export function useContributorInfo() {
    const authorMessage = computed(() => genMessage(Authors))
    const contributorMessage = computed(() => genMessage(Contributors))

    return {
        authors: Authors,
        contributors: Contributors,
        authorMessage,
        contributorMessage
    }
}

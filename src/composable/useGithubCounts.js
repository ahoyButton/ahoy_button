import { onMounted, reactive } from 'vue'
import { PROJECT_REPO_URL } from '@/utils/urls'

const repo = PROJECT_REPO_URL.replace(/\/$/, '')
const slug = new URL(repo).pathname.slice(1)
const owner = slug.split('/')[0]
const profile = `https://github.com/${owner}`
const buttons = [
    { label: 'Fork', href: `${repo}/fork`, field: 'forks_count', countUrl: `${repo}/network` },
    { label: 'Star', href: repo, field: 'stargazers_count', countUrl: `${repo}/stargazers` },
    { label: 'Follow', href: profile, field: 'followers', countUrl: `${profile}/followers` }
]

const counts = reactive({})
let requested = false

async function loadCounts(path, fields) {
    try {
        const response = await fetch(`https://api.github.com/${path}`)
        if (!response.ok) return
        const data = await response.json()
        for (const field of fields) {
            if (Number.isInteger(data[field])) counts[field] = data[field]
        }
    } catch {
        // Links remain available even when GitHub is unreachable.
    }
}

export function useGithubCounts() {
    onMounted(() => {
        if (requested) return
        requested = true
        loadCounts(`repos/${slug}`, ['forks_count', 'stargazers_count'])
        loadCounts(`users/${owner}`, ['followers'])
    })

    return {
        buttons,
        counts
    }
}

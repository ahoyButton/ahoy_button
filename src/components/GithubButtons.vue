<template>
    <div v-for="button in buttons" :key="button.label" class="gh-button-container">
        <a class="gh-button" :href="button.href" target="_blank" rel="noopener">
            <svg v-if="button.label === 'Fork'" width="10" height="16" aria-hidden="true">
                <g fill="none" stroke="currentColor">
                    <circle cx="2" cy="3" r="1.6" stroke-width=".8" />
                    <circle cx="8" cy="3" r="1.6" stroke-width=".8" />
                    <circle cx="5" cy="13" r="1.6" stroke-width=".8" />
                    <path d="M2 4.7v1.6l3 3 3-3V4.7M5 9v2.4" stroke-width="2" />
                </g>
            </svg>
            <svg v-else-if="button.label === 'Star'" width="14" height="16" aria-hidden="true">
                <polygon fill="currentColor" points="7,1 9.2,5.3 14,6 10.5,9.3 11.3,14 7,11.7 2.7,14 3.5,9.3 0,6 4.8,5.3" />
            </svg>
            <i v-else class="iconfont el-icon-abgithub" aria-hidden="true"></i>
            {{ button.label }}
        </a>
        <a v-if="counts[button.field] != null" class="social-count"
           :href="button.countUrl" target="_blank" rel="noopener">
            {{ counts[button.field].toLocaleString('en-US') }}
        </a>
    </div>
</template>

<script>
import { reactive } from 'vue'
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

// The landing page and the desktop footer share the same counters.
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

export default {
    name: 'GithubButtons',
    data: () => ({ buttons, counts }),
    mounted() {
        if (requested) return
        requested = true
        loadCounts(`repos/${slug}`, ['forks_count', 'stargazers_count'])
        loadCounts(`users/${owner}`, ['followers'])
    }
}
</script>

<style scoped>
.gh-button-container {
    float: left;
    display: flex;
    margin: 0 5px;
}

.gh-button-container a {
    padding: 3px 10px;
    border: 1px solid rgba(27, 31, 35, .2);
    color: #24292e;
    font-weight: 600;
    font-size: 12px;
    line-height: 20px;
    text-decoration: none;
}

.gh-button {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    white-space: nowrap;
    user-select: none;
    background: #eff3f6 linear-gradient(#fafbfc, #eff3f6 90%) -1px -1px / 110% 110% repeat-x;
    border-radius: 3px 0 0 3px;
}

.gh-button:only-child {
    border-radius: 3px;
}

.gh-button svg,
.gh-button .iconfont {
    display: inline-block;
    vertical-align: text-top;
    font-size: 16px;
    line-height: 1;
}

.gh-button:hover {
    background: #e6ebf1 linear-gradient(#f0f3f6, #e6ebf1 90%) 0 -.5em / 110% 110% repeat-x;
    border-color: rgba(27, 31, 35, .35);
}

.gh-button:focus {
    box-shadow: 0 0 0 .2em rgba(3, 102, 214, .3);
    outline: 0;
}

.gh-button:active {
    background: #e9ecef;
    box-shadow: inset 0 .15em .3em rgba(27, 31, 35, .15);
}

.gh-button-container .social-count {
    border-radius: 0 3px 3px 0;
    background: white;
    border-left: 0;
}

.social-count:hover {
    color: #0366d6;
}
</style>

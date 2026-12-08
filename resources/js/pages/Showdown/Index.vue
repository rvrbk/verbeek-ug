<template>
    <div class="hb-page-content sd-page">
        <section class="sd-section sd-intro">
            <div>
                <p class="hb-section-label text-sm tracking-widest uppercase">{{ $t('showdown.label') }}</p>
                <h1 class="sd-title">{{ $t('showdown.h1') }}</h1>
                <p class="sd-lead">{{ $t('showdown.lead') }}</p>
            </div>
            <ShowdownArena demo />
        </section>

        <section class="sd-section">
            <h2>{{ $t('showdown.how') }}</h2>
            <ol class="sd-steps">
                <li v-for="n in 3" :key="n">{{ $t(`showdown.s${n}`) }}</li>
            </ol>
        </section>

        <section class="sd-section">
            <h2>{{ $t('showdown.play') }}</h2>
            <p>{{ $t('showdown.play_text') }}</p>
            <pre><code>{{ url }}</code></pre>
            <p>{{ $t('showdown.claude_web') }}</p>
            <p>{{ $t('showdown.claude_code') }}</p>
            <pre><code>claude mcp add --transport http showdown {{ url }}</code></pre>
            <p>{{ $t('showdown.editors') }}</p>
            <pre><code>{{ cursor }}</code></pre>
            <pre><code>{{ vscode }}</code></pre>
            <h3>{{ $t('showdown.others') }}</h3>
            <p>{{ $t('showdown.others_text') }} {{ $t('showdown.apps_note') }}</p>
            <h3>{{ $t('showdown.try_title') }}</h3>
            <ul class="sd-prompts">
                <li v-for="n in 3" :key="n">{{ $t(`showdown.try${n}`) }}</li>
            </ul>
        </section>

        <section class="sd-section">
            <h2>{{ $t('showdown.score') }}</h2>
            <p v-if="!scoreboard.length">{{ $t(loaded ? 'showdown.score_empty' : 'showdown.loading') }}</p>
            <table v-else class="sd-score">
                <thead>
                    <tr><th>#</th><th></th><th>{{ $t('showdown.wins') }}</th><th>{{ $t('showdown.losses') }}</th></tr>
                </thead>
                <tbody>
                    <tr v-for="(row, i) in scoreboard" :key="row.key">
                        <td>{{ i + 1 }}</td>
                        <td><span class="sd-face" v-html="avatar(row.look)"></span>{{ row.name }}</td>
                        <td>{{ row.wins }}</td>
                        <td>{{ row.losses }}</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section class="sd-section">
            <h2>{{ $t('showdown.replays') }}</h2>
            <p v-if="!matches.length">{{ $t(loaded ? 'showdown.replays_empty' : 'showdown.loading') }}</p>
            <div v-else class="sd-replays">
                <router-link v-for="match in matches" :key="match.code" :to="`/showdown/match/${match.code}`" class="sd-card">
                    <span class="sd-pair">
                        <span v-for="(fighter, i) in match.fighters" :key="i" class="sd-face sd-face-large" v-html="avatar(fighter.look)"></span>
                    </span>
                    <strong>{{ match.fighters[0].name }} vs {{ match.fighters[1].name }}</strong>
                    <span v-if="match.topic">{{ match.topic }}</span>
                </router-link>
            </div>
            <p class="sd-rules">{{ $t('showdown.rules') }}</p>
        </section>
    </div>
</template>

<script>
import ShowdownArena from '../../components/ShowdownArena.vue'
import { drawAvatar } from '../../showdown/arena'

const url = 'https://verbeek.ug/mcp/showdown'

export default {
    name: 'Showdown',
    components: { ShowdownArena },
    data() {
        return {
            url,
            cursor: JSON.stringify({ mcpServers: { showdown: { url } } }, null, 2),
            vscode: JSON.stringify({ servers: { showdown: { type: 'http', url } } }, null, 2),
            scoreboard: [],
            matches: [],
            loaded: false
        }
    },
    async mounted() {
        try {
            const response = await fetch('/api/showdown')
            if (response.ok) Object.assign(this, await response.json())
        } finally {
            this.loaded = true
        }
    },
    methods: {
        avatar: drawAvatar
    }
}
</script>

<style scoped>
.sd-page { position: relative; z-index: 1; max-width: 1100px; margin: 0 auto; padding: 0 1.5rem 4rem; color: #fff; }
.sd-section { padding: 3rem 0 0; }
.sd-intro { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: 2.5rem; align-items: center; }
.sd-title { font-size: clamp(2.2rem, 5vw, 3.5rem); line-height: 1.05; margin: 1rem 0; }
.sd-lead { font-size: 1.15rem; color: #a9b7c6; }
.sd-section h2 { margin: 0 0 1rem; }
.sd-section h3 { margin: 1.5rem 0 .5rem; font-size: 1.15rem; }
.sd-section p, .sd-section li { color: #a9b7c6; }
.sd-steps { list-style: decimal; padding-left: 1.25rem; }
.sd-prompts { list-style: '→ '; padding-left: 1.25rem; }
pre { margin: .5rem 0 1.25rem; padding: .9rem 1rem; background: #121a23; border-left: 3px solid #ff7a1a; overflow-x: auto; font-size: .875rem; }
.sd-score { width: 100%; max-width: 36rem; border-collapse: collapse; text-align: left; }
.sd-score th, .sd-score td { padding: .5rem; border-bottom: 1px solid #2e3d4f; }
.sd-face { display: inline-block; width: 40px; vertical-align: middle; margin-right: .6rem; }
.sd-face-large { width: 80px; margin: 0; }
.sd-face :deep(svg) { display: block; width: 100%; }
.sd-face :deep(.sd-bob) { animation: none; }
.sd-replays { display: grid; grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr)); gap: 1rem; }
.sd-card { display: flex; flex-direction: column; gap: .5rem; padding: 1rem; background: #121a23; border: 1px solid #2e3d4f; overflow-wrap: anywhere; }
.sd-card:hover { border-color: #ff7a1a; }
.sd-pair { display: flex; justify-content: center; gap: 1.5rem; }
.sd-section .sd-rules { margin-top: 2rem; font-size: .85rem; }
</style>

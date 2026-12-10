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

        <section v-if="fighters.length" class="sd-section">
            <h2>{{ $t('showdown.gallery') }}</h2>
            <p>{{ $t('showdown.gallery_text') }}</p>
            <div v-for="group in groups" :key="group.category">
                <h3>{{ $t(`showdown.cat_${group.category}`) }}</h3>
                <div class="sd-roster">
                    <button v-for="fighter in group.fighters" :key="fighter.key" type="button" class="sd-pick" :class="{ on: picked.includes(fighter.name) }" :aria-pressed="picked.includes(fighter.name)" @click="toggle(fighter.name)">
                        <span class="sd-face sd-face-large sd-portrait" v-html="avatar(fighter.look)"></span>
                        {{ fighter.name }}
                        <small v-if="fighter.requested_by" class="sd-credit">{{ $t('showdown.requested_by', { name: fighter.requested_by }) }}</small>
                    </button>
                </div>
            </div>
            <div class="sd-choice">
                <span v-for="(fighter, i) in chosen" :key="fighter.key" class="sd-face sd-portrait" :class="{ 'sd-cool': i === 1 }" v-html="avatar(fighter.look)"></span>
                <div class="sd-next" aria-live="polite">
                    <template v-if="sentence">
                        <p class="sd-sentence">{{ sentence }}</p>
                        <p>{{ $t(copied ? 'showdown.next_copied' : 'showdown.next') }}</p>
                        <a href="#connect">{{ $t('showdown.first_time') }} &darr;</a>
                    </template>
                    <p v-else>{{ $t('showdown.pick_none') }}</p>
                </div>
                <template v-if="sentence">
                    <button type="button" class="sd-action sd-primary" @click="copy">{{ $t(copied ? 'showdown.copied' : 'showdown.copy_sentence') }}</button>
                </template>
                <button type="button" class="sd-action" @click="surprise">{{ $t('showdown.surprise') }}</button>
                <template v-if="sentence">
                    <button type="button" class="sd-action" @click="picked = []">{{ $t('showdown.clear') }}</button>
                </template>
            </div>
        </section>

        <section class="sd-section">
            <h2>{{ $t('showdown.how') }}</h2>
            <ol class="sd-steps">
                <li v-for="n in 3" :key="n">{{ $t(`showdown.s${n}`) }}</li>
            </ol>
            <h3>{{ $t('showdown.own_title') }}</h3>
            <p v-for="n in 3" :key="n">{{ $t(`showdown.own${n}`) }}</p>
        </section>

        <section id="connect" class="sd-section">
            <h2>{{ $t('showdown.play') }}</h2>
            <p>{{ $t('showdown.play_text') }}</p>
            <CodeBlock :code="url" />
            <p>{{ $t('showdown.claude_web') }}</p>
            <p>{{ $t('showdown.claude_code') }}</p>
            <CodeBlock :code="`claude mcp add --transport http showdown ${url}`" />
            <p>{{ $t('showdown.editors') }}</p>
            <CodeBlock label="Cursor" :code="cursor" />
            <CodeBlock label="VS Code" :code="vscode" />
            <h3>{{ $t('showdown.others') }}</h3>
            <p>{{ $t('showdown.others_text') }} {{ $t('showdown.apps_note') }}</p>
            <h3>{{ $t('showdown.try_title') }}</h3>
            <ul class="sd-prompts">
                <li v-for="n in 4" :key="n">{{ $t(`showdown.try${n}`) }}</li>
            </ul>
        </section>

        <section id="request" class="sd-section">
            <h2>{{ $t('showdown.req_title') }}</h2>
            <p>{{ $t('showdown.req_text') }}</p>
            <p v-if="requestState === 'done'" class="sd-thanks" role="status">{{ $t('showdown.req_thanks') }}</p>
            <form v-else class="sd-form" @submit.prevent="sendRequest">
                <label>{{ $t('showdown.req_character') }}
                    <input v-model.trim="request.character" type="text" maxlength="60" minlength="2" required autocomplete="off">
                </label>
                <label>{{ $t('showdown.req_note') }}
                    <textarea v-model.trim="request.note" maxlength="300" rows="3"></textarea>
                </label>
                <label>{{ $t('showdown.req_name') }}
                    <input v-model.trim="request.display_name" type="text" maxlength="40" autocomplete="off">
                </label>
                <label class="sd-check">
                    <input v-model="request.show_name" type="checkbox" :disabled="!request.display_name">
                    {{ $t('showdown.req_show') }}
                </label>
                <input v-model="request.website" type="text" name="website" class="sd-hidden" tabindex="-1" autocomplete="off" aria-hidden="true">
                <p class="sd-hint">{{ $t('showdown.req_hint') }}</p>
                <p v-if="requestState === 'error' || requestState === 'limit'" class="sd-error" role="alert">{{ $t(requestState === 'limit' ? 'showdown.req_limit' : 'showdown.req_error') }}</p>
                <button type="submit" class="sd-action sd-primary" :disabled="requestState === 'sending'">{{ $t(requestState === 'sending' ? 'showdown.req_sending' : 'showdown.req_send') }}</button>
            </form>
        </section>

        <section id="help" class="sd-section">
            <h2>{{ $t('showdown.help') }}</h2>
            <template v-for="n in 6" :key="n">
                <h3>{{ $t(`showdown.q${n}`) }}</h3>
                <p>{{ $tm(`showdown.answer${n}`) }}</p>
            </template>
            <p><router-link to="/privacy">{{ $t('showdown.privacy') }}</router-link></p>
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
                        <td><span class="sd-face sd-portrait" v-html="avatar(row.look)"></span>{{ row.name }}</td>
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
                        <span v-for="(fighter, i) in match.fighters" :key="i" class="sd-face sd-face-large sd-portrait" :class="{ 'sd-cool': i === 1 }" v-html="avatar(fighter.look)"></span>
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
import CodeBlock from '../../components/CodeBlock.vue'
import ShowdownArena from '../../components/ShowdownArena.vue'
import { drawAvatar } from '../../showdown/arena'

const url = 'https://verbeek.ug/mcp/showdown'

export default {
    name: 'Showdown',
    components: { CodeBlock, ShowdownArena },
    data() {
        return {
            url,
            cursor: JSON.stringify({ mcpServers: { showdown: { url } } }, null, 2),
            vscode: JSON.stringify({ servers: { showdown: { type: 'http', url } } }, null, 2),
            fighters: [],
            picked: [],
            copied: false,
            scoreboard: [],
            matches: [],
            loaded: false,
            request: { character: '', note: '', display_name: '', show_name: false, website: '' },
            requestState: 'idle'
        }
    },
    computed: {
        groups() {
            return ['history', 'cartoon', 'movie', 'book', 'comic'].map((category) => ({
                category,
                fighters: this.fighters.filter((fighter) => fighter.category === category)
            }))
        },
        chosen() {
            return this.picked.map((name) => this.fighters.find((fighter) => fighter.name === name))
        },
        sentence() {
            const [a, b] = this.picked
            if (!a) return ''
            return this.$t(b ? 'showdown.pick_two' : 'showdown.pick_one', { a, b })
        }
    },
    watch: {
        picked() {
            this.copied = false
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
        avatar: drawAvatar,
        // At most two fighters: a third replaces the one picked longest ago
        toggle(name) {
            this.picked = this.picked.includes(name)
                ? this.picked.filter((other) => other !== name)
                : [...this.picked, name].slice(-2)
        },
        surprise() {
            const first = Math.floor(Math.random() * this.fighters.length)
            // A step of at least one around the list, so nobody ends up fighting themselves
            const second = (first + 1 + Math.floor(Math.random() * (this.fighters.length - 1))) % this.fighters.length
            this.picked = [this.fighters[first].name, this.fighters[second].name]
        },
        async sendRequest() {
            this.requestState = 'sending'
            try {
                const response = await fetch('/api/showdown/requests', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
                    },
                    body: JSON.stringify({ ...this.request, show_name: Boolean(this.request.display_name && this.request.show_name) })
                })
                this.requestState = response.ok ? 'done' : response.status === 429 ? 'limit' : 'error'
            } catch (error) {
                this.requestState = 'error'
            }
        },
        async copy() {
            await navigator.clipboard.writeText(this.sentence)
            this.copied = true
        }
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
.sd-credit { color: #ffb066; font-size: .7rem; }
.sd-form { display: grid; gap: 1rem; max-width: 36rem; }
.sd-form label { display: grid; gap: .35rem; color: #a9b7c6; font-size: .95rem; }
.sd-form input[type='text'], .sd-form textarea { padding: .65rem .8rem; background: #121a23; border: 2px solid #2e3d4f; color: #fff; font: inherit; }
.sd-form input[type='text']:focus, .sd-form textarea:focus { outline: none; border-color: #ff7a1a; }
.sd-form .sd-check { display: flex; align-items: center; gap: .6rem; }
.sd-hidden { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.sd-hint { font-size: .85rem; margin: 0; }
.sd-error { color: #ff8a8a !important; margin: 0; }
.sd-thanks { color: #8fe0a8 !important; }
.sd-form .sd-action { justify-self: start; }
.sd-roster { display: grid; grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr)); gap: .5rem; }
.sd-pick { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: .4rem; padding: .75rem .25rem; background: #121a23; border: 2px solid #2e3d4f; color: #fff; font-size: .8rem; line-height: 1.25; cursor: pointer; }
/* The layout restyles every button on hover; these cards keep their own colours */
.sd-pick:hover { background: #212e3c !important; color: #fff !important; border-color: #6f8196 !important; }
.sd-pick.on, .sd-pick.on:hover { border-color: #ff7a1a !important; background: #3a2a1e !important; }
.sd-choice { position: sticky; bottom: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; margin-top: 1.5rem; padding: .9rem 1rem; background: #121a23; border-top: 3px solid #ff7a1a; }
.sd-choice .sd-face { width: 52px; margin: 0; }
.sd-next { flex: 1 1 14rem; }
.sd-choice p { margin: 0; color: #fff; }
.sd-choice .sd-sentence { font-weight: 700; font-size: 1.05rem; }
.sd-next a { color: #ff7a1a; font-size: .85rem; text-decoration: underline; }
.sd-action { padding: .5rem .9rem; background: transparent; border: 1px solid #ff7a1a; color: #ff7a1a; font-weight: 700; cursor: pointer; }
.sd-action:hover { background: #ff7a1a !important; color: #121a23 !important; border-color: #ff7a1a !important; }
.sd-action.sd-primary { background: #ff7a1a; color: #121a23; }
.sd-section .sd-rules { margin-top: 2rem; font-size: .85rem; }
</style>

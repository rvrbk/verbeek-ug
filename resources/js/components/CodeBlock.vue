<template>
    <figure class="code-block">
        <figcaption v-if="label">{{ label }}</figcaption>
        <div class="code-frame">
            <pre><code>{{ code }}</code></pre>
            <button type="button" aria-live="polite" @click="copy">{{ $t(copied ? 'showdown.copied' : 'showdown.copy') }}</button>
        </div>
    </figure>
</template>

<script>
export default {
    name: 'CodeBlock',
    props: {
        code: { type: String, required: true },
        label: { type: String, default: '' }
    },
    data() {
        return { copied: false }
    },
    beforeUnmount() {
        clearTimeout(this.timer)
    },
    methods: {
        async copy() {
            await navigator.clipboard.writeText(this.code)
            this.copied = true
            clearTimeout(this.timer)
            this.timer = setTimeout(() => { this.copied = false }, 2000)
        }
    }
}
</script>

<style scoped>
.code-block { margin: .5rem 0 1.25rem; }
figcaption { margin-bottom: .25rem; font-size: .8rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #a9b7c6; }
.code-frame { display: flex; align-items: flex-start; gap: .75rem; padding: .6rem .6rem .6rem 1rem; background: #121a23; border-left: 3px solid #ff7a1a; }
pre { flex: 1; min-width: 0; margin: 0; padding: .3rem 0; overflow-x: auto; font-size: .875rem; color: #fff; }
button { flex: none; padding: .4rem .75rem; background: transparent; border: 1px solid #ff7a1a; border-radius: 2px; color: #ff7a1a; font-size: .75rem; font-weight: 700; cursor: pointer; }
/* The layout restyles every button on hover */
button:hover { background: #ff7a1a !important; color: #121a23 !important; border-color: #ff7a1a !important; }
</style>

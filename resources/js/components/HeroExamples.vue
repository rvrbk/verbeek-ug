<template>
    <div class="he">
        <p class="he-title">{{ $t('home.slides.label') }}</p>
        <!-- Sharing a name keeps one example open at a time -->
        <details v-for="(item, i) in $tm('home.slides.items')" :key="i" name="hero-example" class="he-item" :open="i === 0">
            <summary>{{ $t('home.slides.items.' + i + '.headline') }}</summary>
            <div class="he-body">
                <p>{{ $t('home.slides.items.' + i + '.text') }}</p>
                <ul :class="'he-' + (kinds[i] || 'money')">
                    <li v-for="n in 3" :key="n">{{ $t('home.slides.items.' + i + '.lines.' + (n - 1)) }}</li>
                </ul>
                <p class="he-gain">{{ $t('home.slides.items.' + i + '.gain') }}</p>
            </div>
        </details>
        <details name="hero-example" class="he-item">
            <summary>{{ $t('home.chat.headline') }}</summary>
            <div class="he-body"><ChatVisual /></div>
        </details>
    </div>
</template>

<script>
import ChatVisual from './ChatVisual.vue'

export default {
    name: 'HeroExamples',
    components: { ChatVisual },
    data() {
        // How the lines of each example are drawn, in the order of home.slides.items
        return { kinds: ['money', 'offline', 'sms'] }
    }
}
</script>

<style scoped>
.he { background: #26384a; border: 1px solid rgba(169, 183, 198, 0.25); border-radius: 12px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.he p, .he ul { margin: 0; padding: 0; list-style: none; }
.he .he-title { padding: 1.1rem 1.5rem; color: #ffb37a; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; }
.he-item { border-top: 1px solid rgba(169, 183, 198, 0.2); }
.he-item summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1rem 1.5rem; color: #fff; font-weight: 700; line-height: 1.35; cursor: pointer; list-style: none; }
.he-item summary::-webkit-details-marker { display: none; }
.he-item summary::after { content: '+'; color: #ff7a1a; font-size: 1.4rem; line-height: 1; }
.he-item[open] summary::after { content: '\2212'; }
.he-item summary:hover { color: #ffb37a; }
.he-item summary:focus-visible { outline: 2px solid #ff7a1a; outline-offset: -2px; }
.he-body { display: grid; gap: 0.9rem; padding: 0 1.5rem 1.5rem; }
.he-body > p { color: #c3cfdb; font-size: 0.95rem; line-height: 1.55; }
.he ul { display: grid; gap: 0.5rem; }
.he li { padding: 0.65rem 0.9rem; border-radius: 8px; background: #fff; color: #1c2430; font-size: 0.95rem; }
.he-money li::before { content: '\2713'; margin-right: 0.7rem; color: #d95f00; font-weight: 800; }
.he-offline li { border-left: 5px solid #8a99a8; }
.he-offline li:last-child { border-left-color: #1e7a4c; }
.he .he-sms { gap: 0; padding: 0.35rem 0; background: #0f161e; border: 2px solid #8a99a8; border-radius: 8px; font-family: ui-monospace, monospace; }
.he .he-sms li { padding: 0.4rem 0.9rem; background: transparent; color: #fff; }
.he-body > .he-gain { color: #ffb37a; font-weight: 500; }
</style>

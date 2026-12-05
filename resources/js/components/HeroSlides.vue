<template>
    <div class="hs">
        <div class="hs-slide" :class="{ on: current === 0 }"><ChatVisual /></div>
        <div v-for="(kind, i) in ['money', 'offline', 'sms']" :key="kind" class="hs-slide" :class="{ on: current === i + 1 }">
            <div class="hs-card">
                <ul :class="'hs-' + kind">
                    <li v-for="n in 3" :key="n">{{ $t('home.slides.items.' + i + '.lines.' + (n - 1)) }}</li>
                </ul>
                <p class="hs-gain">{{ $t('home.slides.items.' + i + '.gain') }}</p>
            </div>
        </div>
    </div>
</template>

<script>
import ChatVisual from './ChatVisual.vue'

export default {
    name: 'HeroSlides',
    components: { ChatVisual },
    props: {
        current: { type: Number, required: true }
    }
}
</script>

<style scoped>
.hs { display: grid; align-items: center; width: 100%; max-width: 29rem; pointer-events: auto; }
/* All slides share one cell, so nothing around them moves when they change */
.hs-slide { grid-area: 1 / 1; display: grid; opacity: 0; visibility: hidden; transition: opacity 0.5s, visibility 0.5s; }
.hs-slide.on { opacity: 1; visibility: visible; }
.hs-card { display: flex; flex-direction: column; justify-content: center; gap: 1.25rem; padding: 1.5rem; background: #26384a; border: 1px solid rgba(169, 183, 198, 0.25); border-radius: 12px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.hs-card p, .hs-card ul { margin: 0; padding: 0; list-style: none; }
.hs-card ul { display: grid; gap: 0.7rem; }
.hs-card li { padding: 0.8rem 1rem; border-radius: 10px; background: #fff; color: #1c2430; }
.hs-money li::before { content: '\2713'; margin-right: 0.7rem; color: #d95f00; font-weight: 800; }
.hs-offline li { border-left: 5px solid #8a99a8; }
.hs-offline li:last-child { border-left-color: #1e7a4c; }
.hs-card .hs-sms { gap: 0; padding: 0.5rem 0; border-radius: 10px; background: #0f161e; border: 2px solid #8a99a8; font-family: ui-monospace, monospace; }
.hs-sms li { background: transparent; color: #fff; padding: 0.55rem 1rem; }
.hs-gain { color: #ffb37a; font-weight: 500; }
</style>

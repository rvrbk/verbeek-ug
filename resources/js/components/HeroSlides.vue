<template>
    <div class="hs" role="group" :aria-label="$t('home.slides.label')" @mouseenter="hover = true" @mouseleave="hover = false" @focusin="hover = true" @focusout="hover = false">
        <div class="hs-stage">
            <div class="hs-slide" :class="{ on: current === 0 }"><ChatVisual /></div>
            <div v-for="(kind, i) in kinds" :key="kind" class="hs-slide" :class="{ on: current === i + 1 }">
                <div class="hs-card">
                    <p class="hs-title">{{ $t('home.slides.items.' + i + '.title') }}</p>
                    <ul :class="'hs-' + kind">
                        <li v-for="n in 3" :key="n">{{ $t('home.slides.items.' + i + '.lines.' + (n - 1)) }}</li>
                    </ul>
                    <p class="hs-gain">{{ $t('home.slides.items.' + i + '.gain') }}</p>
                </div>
            </div>
        </div>
        <div class="hs-dots">
            <button v-for="n in 4" :key="n" type="button" :class="{ on: current === n - 1 }" :aria-label="$t('home.slides.show') + ' ' + n" :aria-current="current === n - 1" @click="select(n - 1)"></button>
        </div>
    </div>
</template>

<script>
import ChatVisual from './ChatVisual.vue'

export default {
    name: 'HeroSlides',
    components: { ChatVisual },
    data() {
        return { current: 0, hover: false, kinds: ['money', 'offline', 'sms'] }
    },
    mounted() {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.timer = setInterval(() => {
                if (!this.hover) this.current = (this.current + 1) % 4
            }, 6000)
        }
    },
    beforeUnmount() {
        clearInterval(this.timer)
    },
    methods: {
        // Choosing a slide yourself stops the rotation
        select(index) {
            this.current = index
            clearInterval(this.timer)
        }
    }
}
</script>

<style scoped>
.hs { width: 100%; max-width: 29rem; pointer-events: auto; }
/* All slides share one cell, so the height stays that of the tallest */
.hs-stage { display: grid; }
.hs-slide { grid-area: 1 / 1; display: grid; opacity: 0; visibility: hidden; transition: opacity 0.5s, visibility 0.5s; }
.hs-slide.on { opacity: 1; visibility: visible; }
.hs-card { display: flex; flex-direction: column; justify-content: center; gap: 1.25rem; padding: 1.5rem; background: #26384a; border: 1px solid rgba(169, 183, 198, 0.25); border-radius: 12px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.hs-card p, .hs-card ul { margin: 0; padding: 0; list-style: none; }
.hs-title { color: #fff; font-weight: 700; font-size: 1.15rem; }
.hs-card ul { display: grid; gap: 0.7rem; }
.hs-card li { padding: 0.8rem 1rem; border-radius: 10px; background: #fff; color: #1c2430; }
.hs-money li::before { content: '\2713'; margin-right: 0.7rem; color: #d95f00; font-weight: 800; }
.hs-offline li { border-left: 5px solid #8a99a8; }
.hs-offline li:last-child { border-left-color: #1e7a4c; }
.hs-card .hs-sms { gap: 0; padding: 0.5rem 0; border-radius: 10px; background: #0f161e; border: 2px solid #8a99a8; font-family: ui-monospace, monospace; }
.hs-sms li { background: transparent; color: #fff; padding: 0.55rem 1rem; }
.hs-gain { color: #ffb37a; font-weight: 500; }
.hs-dots { display: flex; justify-content: center; gap: 0.4rem; margin-top: 0.75rem; }
.hs-dots button { width: 2rem; height: 1.5rem; padding: 0; border: 0; background: transparent; cursor: pointer; }
.hs-dots button::before { content: ''; display: block; height: 4px; border-radius: 2px; background: rgba(169, 183, 198, 0.4); }
.hs-dots button.on::before { background: #ff7a1a; }
</style>

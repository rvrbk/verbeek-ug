<template>
    <div class="hb-page-content">
        <section class="hb-section hb-hero-section card-hero flex items-center justify-center">
            <div class="hb-hero-bg">
                <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" class="hb-hero-svg">
                    <line x1="0" y1="400" x2="400" y2="0" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                    <line x1="400" y1="0" x2="800" y2="200" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                    <line x1="800" y1="200" x2="1200" y2="0" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                    <line x1="1200" y1="0" x2="1440" y2="200" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                    <circle cx="400" cy="0" r="6" fill="#f5ab8b"/>
                    <circle cx="800" cy="200" r="6" fill="#f5ab8b"/>
                    <circle cx="1200" cy="0" r="6" fill="#f5ab8b"/>
                    <circle cx="1440" cy="200" r="6" fill="#f5ab8b"/>
                    <circle cx="0" cy="400" r="6" fill="#f5ab8b"/>
                </svg>
            </div>
            <div class="hb-hero-content text-center relative z-10">
                <p class="hb-hero-subtitle text-sm tracking-widest uppercase">{{ $t('card.subtitle') }}</p>
                <h1 class="hb-hero-title">Rik Verbeek</h1>
                <p class="hb-hero-description">{{ $t('card.role') }}</p>
            </div>
        </section>

        <section class="hb-section card-section">
            <div class="hb-container">
                <div class="card-panel">
                    <p class="card-intro">{{ $t('card.intro') }}</p>
                    <div class="card-actions">
                        <a href="/card/contact.vcf" class="hb-btn hb-btn-accent">{{ $t('card.add_contact') }}</a>
                        <a :href="bookingUrl" target="_blank" rel="noopener" class="hb-btn hb-btn-light" @click.prevent="openBooking">{{ $t('common.book_a_call') }}</a>
                        <a v-if="details.phone" :href="'tel:' + details.phone" class="hb-btn hb-btn-light">{{ $t('card.call') }}</a>
                        <a v-if="details.whatsapp" :href="details.whatsapp" rel="noopener" class="hb-btn hb-btn-light">WhatsApp</a>
                        <a href="mailto:info@verbeek.ug" class="hb-btn hb-btn-light">info@verbeek.ug</a>
                        <router-link to="/contact" class="hb-btn hb-btn-light">{{ $t('card.message') }}</router-link>
                        <router-link to="/portfolio" class="hb-btn hb-btn-light">{{ $t('card.work') }}</router-link>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pointy booking pop-up, the same one the contact page uses -->
        <Teleport to="body">
            <div v-if="bookingOpen" class="hb-booking-overlay" role="dialog" aria-modal="true" :aria-label="$t('common.book_a_call')" @click.self="closeBooking">
                <div class="hb-booking-modal">
                    <button type="button" class="hb-booking-close" :aria-label="$t('common.close')" @click="closeBooking">&times;</button>
                    <iframe :src="bookingUrl" class="hb-booking-frame" :title="$t('common.book_a_call')"></iframe>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'

export default {
    name: 'Card',
    setup() {
        const bookingUrl = 'https://lore.verbeek.ug/pointy/introduction?site=verbeek-ug'
        const bookingOpen = ref(false)
        const details = ref({ phone: null, whatsapp: null })
        const onKey = (event) => { if (event.key === 'Escape') closeBooking() }
        const openBooking = () => {
            bookingOpen.value = true
            document.body.style.overflow = 'hidden'
            window.addEventListener('keydown', onKey)
        }
        const closeBooking = () => {
            bookingOpen.value = false
            document.body.style.overflow = ''
            window.removeEventListener('keydown', onKey)
        }
        onMounted(async () => {
            try {
                details.value = await (await fetch('/api/card')).json()
            } catch (e) {
                // Without the phone number the page simply shows no call buttons
            }
        })
        onBeforeUnmount(closeBooking)

        return { bookingUrl, bookingOpen, details, openBooking, closeBooking }
    }
}
</script>

<style scoped>
.card-panel { max-width: 30rem; margin: 0 auto; }
.card-intro { margin: 0 0 .75rem; font-size: .95rem; text-align: center; color: var(--text-lighter); }
.card-actions { display: grid; gap: .5rem; }
.card-actions .hb-btn { padding: .55rem 1rem !important; text-align: center; }
/* A compact top, so the whole card fits on a phone screen without scrolling */
.hb-site-wrapper .hb-hero-section.card-hero { min-height: 0 !important; padding: 5rem 0 1rem !important; }
.card-hero .hb-hero-subtitle { margin-bottom: .25rem; }
.card-hero .hb-hero-title { margin-bottom: .25rem; font-size: clamp(1.75rem, 4vw, 2.5rem); }
.card-hero .hb-hero-description { font-size: 1rem; }
.hb-site-wrapper .hb-section.card-section { padding: .75rem 0 1.5rem !important; }
.hb-booking-overlay { position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1.5rem; background: rgba(18, 26, 35, 0.8); backdrop-filter: blur(4px); }
.hb-booking-modal { position: relative; width: 100%; max-width: 760px; height: min(860px, 100%); background: #18222d; border: 1px solid rgba(169, 183, 198, 0.25); border-radius: 2px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5); }
.hb-booking-frame { display: block; width: 100%; height: 100%; border: 0; border-radius: 2px; background: #18222d; }
.hb-booking-close { position: absolute; top: 0.25rem; right: 0.75rem; z-index: 1; background: none; border: 0; color: #a9b7c6; font-size: 2rem; line-height: 1; cursor: pointer; }
.hb-booking-close:hover { color: #ff7a1a; }
@media (max-width: 768px) { .hb-booking-overlay { padding: 0; } .hb-booking-modal { height: 100%; border: 0; } }

</style>

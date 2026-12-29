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
                        <a :href="bookingUrl" target="_blank" rel="noopener" class="hb-btn hb-btn-light">{{ $t('common.book_a_call') }}</a>
                        <a v-if="details.phone" :href="'tel:' + details.phone" class="hb-btn hb-btn-light">{{ $t('card.call') }}</a>
                        <a v-if="details.whatsapp" :href="details.whatsapp" target="_blank" rel="noopener" class="hb-btn hb-btn-light card-whatsapp"><WhatsAppIcon class="card-whatsapp-icon" />WhatsApp</a>
                        <a href="mailto:info@verbeek.ug" class="hb-btn hb-btn-light">info@verbeek.ug</a>
                        <a :href="linkedinUrl" target="_blank" rel="noopener" class="hb-btn hb-btn-light">LinkedIn</a>
                        <router-link to="/portfolio" target="_blank" rel="noopener" class="hb-btn hb-btn-light">{{ $t('card.work') }}</router-link>
                    </div>
                </div>
            </div>
        </section>

    </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import WhatsAppIcon from '../../components/WhatsAppIcon.vue'

export default {
    name: 'Card',
    components: { WhatsAppIcon },
    setup() {
        // The booking page opens in its own window, so visitors keep this card open behind it
        const bookingUrl = 'https://lore.verbeek.ug/pointy/introduction?site=verbeek-ug'
        const linkedinUrl = 'https://www.linkedin.com/in/rik-verbeek-5b145b5/'
        const details = ref({ phone: null, whatsapp: null })
        onMounted(async () => {
            try {
                details.value = await (await fetch('/api/card')).json()
            } catch (e) {
                // Without the phone number the page simply shows no call buttons
            }
        })

        return { bookingUrl, linkedinUrl, details }
    }
}
</script>

<style scoped>
.card-panel { max-width: 30rem; margin: 0 auto; }
.card-intro { margin: 0 0 .75rem; font-size: .95rem; text-align: center; color: var(--text-lighter); }
.card-actions { display: grid; gap: .5rem; }
.card-actions .hb-btn { padding: .55rem 1rem !important; text-align: center; }
.card-actions .card-whatsapp { display: flex; align-items: center; justify-content: center; gap: .5rem; }
.card-whatsapp-icon { width: 1.1rem; height: 1.1rem; }
/* A compact top, so the whole card fits on a phone screen without scrolling */
.hb-site-wrapper .hb-hero-section.card-hero { min-height: 0 !important; padding: 5rem 0 1rem !important; }
.card-hero .hb-hero-subtitle { margin-bottom: .25rem; }
.card-hero .hb-hero-title { margin-bottom: .25rem; font-size: clamp(1.75rem, 4vw, 2.5rem); }
.card-hero .hb-hero-description { font-size: 1rem; }
.hb-site-wrapper .hb-section.card-section { padding: .75rem 0 1.5rem !important; }
</style>

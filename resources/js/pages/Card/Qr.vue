<template>
    <div class="hb-page-content">
        <section class="hb-section hb-hero-section card-hero flex items-center justify-center">
            <div class="hb-hero-content text-center relative z-10">
                <p class="hb-hero-subtitle text-sm tracking-widest uppercase">{{ $t('card.subtitle') }}</p>
                <h1 class="hb-hero-title">{{ $t('card.qr_title') }}</h1>
                <p class="hb-hero-description">{{ $t('card.qr_hint') }}</p>
            </div>
        </section>

        <section class="hb-section card-section">
            <div class="hb-container qr-wrap">
                <img :src="qrUrl" width="220" height="220" class="qr-code" :alt="$t('card.qr_alt')">
                <p class="qr-url">verbeek.ug/card</p>
                <div class="qr-actions">
                    <a :href="qrUrl" download="verbeek-ug-card-qr.svg" class="hb-btn hb-btn-light">{{ $t('card.qr_download') }}</a>
                    <router-link to="/card" class="hb-btn hb-btn-accent">{{ $t('card.open') }}</router-link>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
// A bound value, so the build leaves the file in public/ alone instead of trying to bundle it
export default { name: 'CardQr', data: () => ({ qrUrl: '/card-qr.svg' }) }
</script>

<style scoped>
.qr-wrap { display: flex; flex-direction: column; align-items: center; gap: .75rem; }
/* A compact top, so the whole card fits on a phone screen without scrolling */
.hb-site-wrapper .hb-hero-section.card-hero { min-height: 0 !important; padding: 5rem 0 1rem !important; }
.card-hero .hb-hero-subtitle { margin-bottom: .25rem; }
.card-hero .hb-hero-title { margin-bottom: .25rem; font-size: clamp(1.4rem, 4vw, 2.25rem) !important; }
.card-hero .hb-hero-description { font-size: 1rem; }
.hb-site-wrapper .hb-section.card-section { padding: .75rem 0 1.5rem !important; }

.qr-code { max-width: 100%; height: auto; padding: .75rem; background: #fff; }
.qr-url { margin: 0; font-size: 1.125rem; color: var(--text-lighter); }
.qr-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
</style>

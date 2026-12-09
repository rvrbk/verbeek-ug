<template>
    <div class="hb-page-content">
        <section class="hb-section hb-hero-section min-h-[40vh] flex items-center justify-center">
            <div class="hb-hero-content text-center relative z-10">
                <p class="hb-hero-subtitle text-sm tracking-widest uppercase">{{ $t('card.subtitle') }}</p>
                <h1 class="hb-hero-title">{{ $t('card.qr_title') }}</h1>
                <p class="hb-hero-description">{{ $t('card.qr_hint') }}</p>
            </div>
        </section>

        <section class="hb-section">
            <div class="hb-container qr-wrap">
                <img :src="qrUrl" width="320" height="320" class="qr-code" :alt="$t('card.qr_alt')">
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
.qr-wrap { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.qr-code { max-width: 100%; height: auto; padding: 1rem; background: #fff; }
.qr-url { margin: 0; font-size: 1.125rem; color: var(--text-lighter); }
.qr-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
</style>

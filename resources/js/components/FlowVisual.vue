<template>
    <div class="fv">
        <p class="fv-title">{{ $t('home.flow.title') }}</p>
        <ol class="fv-list">
        <li v-for="s in ['paid', 'matched', 'sent']" :key="s" class="fv-step">
            <span class="fv-check">&#10003;</span>
            <div>
                <strong>{{ $t('home.flow.' + s) }}</strong>
                <small>{{ $t('home.flow.' + s + '_sub') }}</small>
            </div>
        </li>
        </ol>
    </div>
</template>

<script>
export default {
    name: 'FlowVisual'
}
</script>

<style scoped>
.fv { width: 100%; max-width: 28rem; }
.fv-title { margin: 0 0 1rem; color: #fff; font-size: 1.05rem; font-weight: 700; }
.fv-list { display: grid; gap: 2rem; margin: 0; padding: 0; list-style: none; }
.fv-step { position: relative; display: flex; align-items: center; gap: 1rem; padding: 1.25rem 1.5rem; background: #fff; color: #1c2430; border-radius: 10px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.fv-step + .fv-step::before { content: ''; position: absolute; left: 2.7rem; bottom: 100%; width: 2px; height: 2rem; background: #ff7a1a; }
.fv-check { display: grid; place-items: center; flex: none; width: 2.4rem; height: 2.4rem; border-radius: 999px; background: #ff7a1a; color: #121a23; font-weight: 800; }
.fv-step strong { display: block; font-size: 1.1rem; }
.fv-step small { display: block; color: #52606f; font-size: 0.85rem; }
</style>

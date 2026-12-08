<template>
    <div class="cv">
        <template v-for="n in 2" :key="n">
            <p class="cv-q">{{ $t('home.chat.items.' + (n - 1) + '.q') }}</p>
            <p class="cv-a">{{ $t('home.chat.items.' + (n - 1) + '.a') }}</p>
        </template>
        <p class="cv-note">{{ $t('home.chat.note') }}</p>
    </div>
</template>

<script>
export default {
    name: 'ChatVisual'
}
</script>

<style scoped>
.cv { display: flex; flex-direction: column; gap: 0.6rem; }
.cv p { margin: 0; line-height: 1.45; }
.cv-q, .cv-a { max-width: 85%; padding: 0.5rem 0.85rem; border-radius: 12px; font-size: 0.95rem; }
.cv-q { align-self: flex-end; background: #ff7a1a; color: #121a23; font-weight: 500; border-bottom-right-radius: 3px; }
.cv-a { align-self: flex-start; background: #fff; color: #1c2430; border-bottom-left-radius: 3px; }
.cv-note { color: #a9b7c6; font-size: 0.85rem; margin-top: 0.4rem !important; }
</style>

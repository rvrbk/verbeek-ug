<template>
    <div class="hb-page-content sd-match">
        <ShowdownArena v-if="match" :match="match" />
        <p v-else>{{ $t(missing ? 'showdown.missing' : 'showdown.loading') }}</p>
        <p class="sd-links">
            <router-link to="/showdown">&larr; {{ $t('showdown.back') }}</router-link>
            <router-link to="/showdown" class="sd-cta">{{ $t('showdown.yours') }} &rarr;</router-link>
        </p>
    </div>
</template>

<script>
import ShowdownArena from '../../components/ShowdownArena.vue'

export default {
    name: 'ShowdownMatch',
    components: { ShowdownArena },
    data() {
        return { match: null, missing: false }
    },
    async mounted() {
        const response = await fetch(`/api/showdown/matches/${encodeURIComponent(this.$route.params.code)}`)
        if (!response.ok) {
            this.missing = true
            return
        }
        this.match = await response.json()
        document.title = `${this.match.fighters[0].name} vs ${this.match.fighters[1].name} | Showdown`
    }
}
</script>

<style scoped>
.sd-match { position: relative; z-index: 1; max-width: 640px; min-height: 60vh; margin: 0 auto; padding: 3rem 1rem; color: #fff; }
.sd-links { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; margin-top: 1.5rem; color: #a9b7c6; }
.sd-cta { color: #ff7a1a; }
</style>

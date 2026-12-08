<template>
    <div class="hb-page-content pv-page">
        <h1>{{ text.h1 }}</h1>
        <p class="pv-updated">{{ text.updated }}</p>
        <p>{{ text.intro }}</p>
        <section v-for="section in text.sections" :key="section.heading">
            <h2>{{ section.heading }}</h2>
            <p>{{ section.body }}</p>
        </section>
    </div>
</template>

<script>
export default {
    name: 'Privacy',
    computed: {
        // tm() gives the raw texts: t() would read the "@" in the e-mail address as vue-i18n syntax
        text() {
            return this.$tm('privacy')
        }
    }
}
</script>

<style scoped>
.pv-page { position: relative; z-index: 1; max-width: 46rem; margin: 0 auto; padding: 3rem 1.5rem 4rem; color: #fff; }
.pv-page h1 { margin: 0 0 .5rem; font-size: clamp(2rem, 5vw, 3rem); line-height: 1.1; }
.pv-page h2 { margin: 2rem 0 .5rem; font-size: 1.25rem; }
.pv-page p { color: #a9b7c6; overflow-wrap: anywhere; }
.pv-page .pv-updated { margin-bottom: 1.5rem; font-size: .85rem; }
</style>

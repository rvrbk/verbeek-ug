<template>
    <div ref="root"></div>
</template>

<script>
import { createArena } from '../showdown/arena'
import '../showdown/arena.css'

const look = (skin, hair, hairColor, headwear, outfit) => ({ species: 'human', skin, hair, hair_color: hairColor, headwear, facial_hair: 'none', eyewear: 'none', outfit })

export default {
    name: 'ShowdownArena',
    props: {
        match: { type: Object, default: null },
        // A built-in sample that keeps looping, for the home page and the game page
        demo: { type: Boolean, default: false }
    },
    mounted() {
        this.start()
    },
    beforeUnmount() {
        this.$refs.root.sdDestroy?.()
    },
    watch: {
        match: 'start'
    },
    methods: {
        start() {
            const match = this.demo ? this.sample() : this.match
            if (match) createArena(this.$refs.root, match, { loop: this.demo })
        },
        sample() {
            // Who strikes, for how much, and the health left afterwards
            const script = [
                { attacker: 'b', damage: 34, hp: { a: 66, b: 100 } },
                { attacker: 'a', damage: 55, hp: { a: 66, b: 45 } },
                { attacker: 'a', damage: 45, hp: { a: 66, b: 0 } }
            ]
            return {
                mode: 'argue',
                language: this.$i18n.locale,
                topic: this.$t('showdown.topic'),
                fighters: [
                    { name: 'Cleopatra', look: look('tan', 'bob', 'black', 'crown', 'yellow') },
                    { name: 'Sherlock Holmes', look: look('pale', 'short', 'black', 'deerstalker', 'brown') }
                ],
                rounds: script.map((roll, i) => ({ ...roll, a: this.$t(`showdown.a${i + 1}`), b: this.$t(`showdown.b${i + 1}`), move: this.$t(`showdown.m${i + 1}`) })),
                winner: 'a',
                finale: this.$t('showdown.finale')
            }
        }
    }
}
</script>

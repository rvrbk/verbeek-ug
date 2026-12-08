/*
 * The Showdown arena: avatars and playback, shared by the website and the MCP app.
 * The MCP app inlines this file into its page, so it must not import anything.
 * Match text comes from strangers: it is only ever set with textContent.
 */

const SKIN = { pale: '#f9dcc4', light: '#f0c19b', tan: '#d39a6a', brown: '#9c6644', dark: '#6b4430', green: '#79b857', blue: '#6aa6e0', yellow: '#ffd93b', grey: '#a6adb8', pink: '#f3a6bd', orange: '#e8873a', black: '#2b2b33', white: '#f4f4f2', red: '#d23f36' }
const HAIR = { black: '#1d1b1e', brown: '#6a4226', blonde: '#e9c46a', red: '#b8432a', grey: '#8d949d', white: '#eef0f2', blue: '#3a6fd0', green: '#3f9d5a', pink: '#e56b9b', orange: '#e07a2f' }
const OUTFIT = { red: '#c8453b', blue: '#3567b7', green: '#3f8f5f', purple: '#7a4fa3', yellow: '#e0b02c', black: '#232329', white: '#e9e9e4', grey: '#6d7686', orange: '#e26d1f', brown: '#80573a', pink: '#d6618f' }
const INK = '#1b1b22'

const HAIR_BACK = {
    long: (c) => `<path d="M26 58C22 20 98 20 94 58L100 104H80L78 60H42L40 104H20Z" fill="${c}"/>`,
    bob: (c) => `<path d="M28 56C24 22 96 22 92 56L95 84H78V56H42V84H25Z" fill="${c}"/>`,
    afro: (c) => `<circle cx="60" cy="46" r="40" fill="${c}"/>`,
    curly: (c) => [[32, 40], [30, 58], [34, 74], [88, 40], [90, 58], [86, 74], [44, 28], [60, 24], [76, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`).join(''),
    wild: (c) => `<path d="M60 14l10 10 14-6-2 14 18 2-12 12 14 10-16 4 6 14-18-4H46l-18 4 6-14-16-4 14-10-12-12 18-2-2-14 14 6Z" fill="${c}"/>`,
}
const HAIR_FRONT = {
    short: (c) => `<path d="M33 52C31 17 89 17 87 52C78 40 70 38 60 40C50 38 42 40 33 52Z" fill="${c}"/>`,
    long: (c) => `<path d="M33 54C31 17 89 17 87 54C76 36 66 36 60 38C52 40 44 40 33 54Z" fill="${c}"/>`,
    bob: (c) => `<path d="M33 52C31 17 89 17 87 52C80 40 40 40 33 52Z" fill="${c}"/>`,
    bun: (c) => `<circle cx="60" cy="22" r="13" fill="${c}"/><path d="M33 54C31 17 89 17 87 54C78 38 42 38 33 54Z" fill="${c}"/>`,
    curly: (c) => `<path d="M33 52C31 17 89 17 87 52C80 40 70 46 60 40C50 46 40 40 33 52Z" fill="${c}"/>`,
    afro: (c) => `<path d="M33 50C34 28 86 28 87 50C75 36 45 36 33 50Z" fill="${c}"/>`,
    spiky: (c) => `<path d="M33 52L30 30L42 36L46 18L56 30L66 14L72 30L86 20L82 36L92 34L87 52C75 38 45 38 33 52Z" fill="${c}"/>`,
    mohawk: (c) => `<path d="M52 40L48 10L60 18L72 10L68 40Z" fill="${c}"/>`,
    wild: (c) => `<path d="M33 52C32 26 88 26 87 52L76 40L68 46L60 36L52 46L44 40Z" fill="${c}"/>`,
}
const HEADWEAR = {
    crown: () => `<path d="M36 32L38 10L49 21L60 6L71 21L82 10L84 32Z" fill="#f6c445" stroke="#a9781a" stroke-width="2"/><circle cx="60" cy="24" r="3" fill="#c8453b"/>`,
    tophat: () => `<rect x="40" y="2" width="40" height="30" rx="2" fill="${INK}"/><rect x="40" y="23" width="40" height="6" fill="#c8453b"/><rect x="28" y="30" width="64" height="7" rx="3" fill="${INK}"/>`,
    wizard: () => `<path d="M30 38L64 -2L90 38Z" fill="#5b6275"/><path d="M20 38Q60 28 100 38Q60 46 20 38Z" fill="#454b5c"/><circle cx="62" cy="20" r="3" fill="#f6c445"/>`,
    pirate: () => `<path d="M24 38C28 6 92 6 96 38Q60 26 24 38Z" fill="${INK}"/><circle cx="60" cy="22" r="5" fill="#eef0f2"/><path d="M52 29L68 33M68 29L52 33" stroke="#eef0f2" stroke-width="2"/>`,
    cowl: (c, o) => `<path d="M31 70L28 8L46 28Q60 22 74 28L92 8L89 70L80 66V52Q70 46 60 54Q50 46 40 52V66Z" fill="${o === OUTFIT.grey ? '#2b3040' : o}"/>`,
    helmet: () => `<path d="M30 48C28 10 92 10 90 48Z" fill="#8d97a6"/><rect x="28" y="44" width="64" height="7" rx="3" fill="#6d7686"/><rect x="56" y="8" width="8" height="14" rx="3" fill="#c8453b"/>`,
    cap: (c, o) => `<path d="M32 44C32 16 88 16 88 44Z" fill="${o}"/><path d="M60 38H102Q102 46 90 46H60Z" fill="${o}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`,
    deerstalker: () => `<path d="M32 42C30 12 90 12 88 42Z" fill="#8a6b45"/><path d="M18 46Q30 34 40 40H80Q90 34 102 46Q90 48 80 44H40Q30 48 18 46Z" fill="#6f5536"/><path d="M46 20L52 42M74 20L68 42M34 32H86" stroke="#6f5536" stroke-width="2"/>`,
    bicorne: () => `<path d="M12 40Q26 4 60 8Q94 4 108 40Q60 26 12 40Z" fill="${INK}"/><circle cx="60" cy="22" r="6" fill="#c8453b"/><circle cx="60" cy="22" r="3" fill="#f4f4f2"/>`,
    headband: (c, o) => `<path d="M33 44Q60 30 87 44L86 50Q60 38 34 50Z" fill="${o}"/><circle cx="60" cy="39" r="4" fill="#f6c445"/>`,
    bow: (c, o) => `<path d="M60 28L42 16V40Z M60 28L78 16V40Z" fill="${o}"/><circle cx="60" cy="28" r="6" fill="${o}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>`,
    horns: () => `<path d="M38 36Q22 30 24 10Q34 24 48 28Z M82 36Q98 30 96 10Q86 24 72 28Z" fill="#e9dfc8"/>`,
}

function ears(species, skin) {
    return {
        mouse: `<circle cx="30" cy="30" r="19" fill="${skin}"/><circle cx="90" cy="30" r="19" fill="${skin}"/>`,
        rabbit: `<ellipse cx="45" cy="18" rx="9" ry="28" fill="${skin}"/><ellipse cx="75" cy="18" rx="9" ry="28" fill="${skin}"/><ellipse cx="45" cy="18" rx="4" ry="20" fill="#f3a6bd"/><ellipse cx="75" cy="18" rx="4" ry="20" fill="#f3a6bd"/>`,
        cat: `<path d="M32 50L30 14L56 32Z M88 50L90 14L64 32Z" fill="${skin}"/>`,
        bear: `<circle cx="36" cy="34" r="13" fill="${skin}"/><circle cx="84" cy="34" r="13" fill="${skin}"/>`,
        dog: `<ellipse cx="30" cy="58" rx="10" ry="24" fill="${skin}" stroke="rgba(0,0,0,.3)" stroke-width="2"/><ellipse cx="90" cy="58" rx="10" ry="24" fill="${skin}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>`,
        alien: `<path d="M36 58L2 44L34 74Z M84 58L118 44L86 74Z" fill="${skin}"/>`,
        robot: `<path d="M60 30V14" stroke="#8d97a6" stroke-width="4"/><circle cx="60" cy="12" r="6" fill="#ff7a1a"/><rect x="24" y="54" width="10" height="18" rx="3" fill="#8d97a6"/><rect x="86" y="54" width="10" height="18" rx="3" fill="#8d97a6"/>`,
    }[species] ?? `<circle cx="33" cy="62" r="7" fill="${skin}"/><circle cx="87" cy="62" r="7" fill="${skin}"/>`
}

function muzzle(species) {
    if (species === 'duck') return `<path d="M36 74Q60 66 84 74Q76 90 60 89Q44 90 36 74Z" fill="#f29f2e"/><path d="M40 77Q60 82 80 77" fill="none" stroke-width="1.8"/>`
    if (['mouse', 'cat', 'dog', 'bear', 'rabbit'].includes(species)) return `<ellipse cx="60" cy="78" rx="19" ry="14" fill="#f3e3d3"/><path d="M52 67Q60 63 68 67Q66 74 60 74Q54 74 52 67Z" fill="${INK}"/>`
    return `<path d="M62 58L66 71Q62 75 56 73" fill="none" stroke-width="2.2"/><path d="M62 60L66 71L61 73Z" fill="#000" opacity=".22" stroke="none"/>`
}

/* Cel shading: flat, hard-edged shadows on the side away from the light, no gradients. */
const shade = (d, opacity = 0.26) => `<path d="${d}" fill="#000" opacity="${opacity}" stroke="none"/>`
const gleam = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.4" opacity=".4"/>`

/**
 * An SVG avatar built from a look (see App\Support\Showdown\Look), inked and cel shaded like
 * the poster art of open-world crime games. Unknown values draw nothing.
 */
export function drawAvatar(look = {}) {
    const skin = SKIN[look.skin] ?? SKIN.light
    const hair = HAIR[look.hair_color] ?? HAIR.brown
    const outfit = OUTFIT[look.outfit] ?? OUTFIT.blue
    const species = look.species
    const animal = species && species !== 'human'
    const dark = look.skin === 'black' || look.eyewear === 'mask'
    const line = dark && look.eyewear !== 'mask' ? '#eef0f2' : INK
    const shirt = look.outfit === 'white' ? '#3b3f4a' : '#eeeae0'
    // Long and tied-up styles without facial hair get a tapered chin, fine brows and painted lips
    const soft = !animal && look.facial_hair === 'none' && ['long', 'bob', 'bun', 'curly'].includes(look.hair)

    // Narrowed eyes under a heavy lid
    const eye = (x, flip) => `<g transform="translate(${x} 59) scale(${flip} 1)"><path d="M-9 0Q-1 -7 9 -1Q2 6 -9 0Z" fill="#fff" stroke-width="1.4"/><circle cx="1" cy="-.5" r="3.1" fill="${INK}" stroke="none"/><circle cx="2.2" cy="-1.8" r="1" fill="#fff" stroke="none"/><path d="M-10 -1Q-1 -8 10 -2" fill="none" stroke-width="2.8"/></g>`
    const browColor = ['white', 'grey', 'blonde'].includes(look.hair_color) ? hair : INK
    const brows = animal && species !== 'alien' ? '' : soft ? `<path d="M38 49Q46 44 56 50M82 49Q74 44 64 50" fill="none" stroke="${browColor}" stroke-width="2.4"/>` : `<path d="M37 49L56 53L55 49L39 45Z M83 49L64 53L65 49L81 45Z" fill="${browColor}" stroke-width="1"/>`

    const eyewear = {
        glasses: `<g fill="none" stroke="${INK}" stroke-width="3"><path d="M37 53H56L54 65Q46 69 39 64Z M64 53H83L81 64Q74 69 66 65Z M56 55H64"/></g>`,
        monocle: `<g fill="none" stroke="#f6c445" stroke-width="2.8"><circle cx="72" cy="59" r="11"/><path d="M80 67L86 104" stroke-width="1.6"/></g>`,
        shades: `<path d="M34 51H86L84 63Q74 72 64 61H56Q46 72 36 63Z" fill="${INK}"/>${gleam('M40 55L52 55M68 55L80 55')}`,
        eyepatch: `<path d="M32 45L88 67" stroke="${INK}" stroke-width="3"/><path d="M62 52L83 55L80 66Q72 71 64 65Z" fill="${INK}"/>`,
    }[look.eyewear] ?? ''
    const mask = look.eyewear === 'mask' ? `<path d="M32 49Q46 43 60 53Q74 43 88 49Q89 66 76 69Q66 69 60 62Q54 69 44 69Q31 66 32 49Z" fill="${INK}"/>` : ''
    const facial = {
        beard: `<path d="M33 66Q36 112 60 120Q84 112 87 66L76 78Q60 70 44 78Z" fill="${hair}"/>${shade('M87 66Q84 112 60 120Q76 100 76 78Z')}`,
        mustache: `<path d="M60 74Q50 69 39 82Q51 83 60 78Q69 83 81 82Q70 69 60 74Z" fill="${hair}"/>`,
        goatee: `<path d="M49 90Q60 86 71 90L66 105L60 110L54 105Z" fill="${hair}"/>`,
    }[look.facial_hair] ?? ''

    const head = species === 'robot'
        ? `<path d="M31 40L40 30H80L89 40V82L78 94H42L31 82Z" fill="${skin}"/>${shade('M76 30H80L89 40V82L78 94H66Q80 70 76 30Z')}`
        : animal
            ? `<ellipse cx="60" cy="62" rx="29" ry="32" fill="${skin}"/>${shade('M72 33Q89 44 89 62Q89 86 64 94Q80 74 72 33Z')}`
            : soft
            ? `<path d="M33 49C33 24 87 24 87 49Q87 72 76 85Q68 95 60 96Q52 95 44 85Q33 72 33 49Z" fill="${skin}"/>${shade('M75 32Q87 38 87 49Q87 72 76 85Q68 95 60 96Q76 82 78 62Q80 44 75 32Z')}${gleam('M39 66Q41 74 45 79')}`
            // A hard jaw and a square chin
            : `<path d="M32 49C32 24 88 24 88 49L87 69L80 84L69 96H51L40 84L33 69Z" fill="${skin}"/>${shade('M75 32Q88 38 88 49L87 69L80 84L69 96H62L74 81Q80 60 75 32Z')}${gleam('M38 66L42 78')}`

    return `<svg viewBox="0 -12 120 152" aria-hidden="true">
<g class="sd-bob" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
${animal ? '' : HAIR_BACK[look.hair]?.(hair) ?? ''}
<path d="M47 80H73L75 104H45Z" fill="${skin}"/>${shade('M47 86Q60 102 73 86V80H47Z', 0.34)}
<path d="M2 142Q5 108 33 100L46 94L60 116L74 94L87 100Q115 108 118 142Z" fill="${outfit}"/>
${shade('M74 94L87 100Q115 108 118 142H90Q96 114 74 94Z')}
<path d="M46 94L60 122L74 94L66 98L60 106L54 98Z" fill="${shirt}"/>
<path d="M46 94L60 122L44 118L48 110L36 102Z M74 94L60 122L76 118L72 110L84 102Z" fill="${outfit}"/>
${shade('M46 94L60 122L44 118L48 110L36 102Z M74 94L60 122L76 118L72 110L84 102Z', 0.18)}
${gleam('M14 134Q17 114 32 107')}
${ears(species, skin)}
${head}
${animal ? '' : HAIR_FRONT[look.hair]?.(hair) ?? ''}
${mask}
<g class="sd-eyes">${eye(47, 1)}${eye(73, -1)}</g>
${brows}
<g class="sd-ko" stroke="${line}" stroke-width="3.4"><path d="M42 54l11 10M53 54l-11 10M67 54l11 10M78 54l-11 10"/></g>
${muzzle(species)}
${facial}
${soft ? `<path class="sd-mouth sd-calm" d="M50 83Q55 79 60 82Q65 79 71 81Q66 90 59 89Q53 89 50 83Z" fill="#b83a4b" stroke-width="1.8"/>` : `<path class="sd-mouth sd-calm" d="M49 84Q59 86 72 80" fill="none" stroke="${line}" stroke-width="3"/>`}
<path class="sd-mouth sd-talk" d="M49 80Q60 77 71 79Q68 91 59 91Q52 90 49 80Z" fill="#4a1519"/>
<path class="sd-mouth sd-hurt" d="M48 88Q60 78 72 86" fill="none" stroke="${line}" stroke-width="3.2"/>
<g class="sd-mouth sd-win"><path d="M45 79Q60 84 76 77Q72 93 59 94Q49 92 45 79Z" fill="#fff"/><path d="M48 85Q60 89 73 83" fill="none" stroke-width="1.4"/></g>
${eyewear}
${HEADWEAR[look.headwear]?.(hair, outfit) ?? ''}
</g></svg>`
}

const LABELS = {
    en: { fight: 'Fight', argue: 'Argument', round: 'Round', ko: 'K.O.!', wins: '{name} wins!', about: 'About', again: 'Play again', skip: 'Skip to the end', open: 'Open replay', fighterHp: 'Health', argueHp: 'Crowd support' },
    fr: { fight: 'Combat', argue: 'Débat', round: 'Round', ko: 'K.-O. !', wins: 'Victoire de {name} !', about: 'Sujet', again: 'Revoir', skip: 'Aller à la fin', open: 'Ouvrir le replay', fighterHp: 'Santé', argueHp: 'Soutien du public' },
    es: { fight: 'Pelea', argue: 'Debate', round: 'Asalto', ko: '¡K.O.!', wins: '¡Gana {name}!', about: 'Tema', again: 'Repetir', skip: 'Ir al final', open: 'Abrir repetición', fighterHp: 'Salud', argueHp: 'Apoyo del público' },
    pt: { fight: 'Luta', argue: 'Debate', round: 'Assalto', ko: 'K.O.!', wins: '{name} vence!', about: 'Tema', again: 'Ver de novo', skip: 'Ir para o fim', open: 'Abrir repetição', fighterHp: 'Saúde', argueHp: 'Apoio do público' },
}

function element(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
}

/**
 * Plays a match (see ShowdownMatch::replay) inside root.
 * Options: onOpen(url) adds an "open replay" button; loop restarts when done and hides the buttons.
 */
export function createArena(root, match, { onOpen, loop = false } = {}) {
    root.sdDestroy?.()

    const t = LABELS[match.language] ?? LABELS.en
    const sides = ['a', 'b']
    let timers = []
    const clear = () => { timers.forEach(clearTimeout); timers = [] }

    const arena = element('div', `sd sd-${match.mode}`)
    const header = element('div', 'sd-header')
    const roundLabel = element('span', 'sd-round')
    header.append(element('span', 'sd-mode', t[match.mode]), roundLabel)

    const stage = element('div', 'sd-stage')
    const fighters = {}
    sides.forEach((side, i) => {
        const fighter = match.fighters[i]
        const box = element('div', `sd-fighter sd-${side}`)
        const avatar = element('div', 'sd-avatar sd-portrait')
        avatar.innerHTML = drawAvatar(fighter.look)
        const bar = element('div', 'sd-hp')
        bar.setAttribute('role', 'meter')
        bar.setAttribute('aria-label', `${match.mode === 'argue' ? t.argueHp : t.fighterHp}: ${fighter.name}`)
        const fill = element('i')
        bar.append(fill)
        const damage = element('div', 'sd-damage')
        box.append(avatar, damage, element('div', 'sd-name', fighter.name), bar)
        fighters[side] = { box, bar, fill, damage, name: fighter.name }
    })
    stage.append(fighters.a.box, element('div', 'sd-vs', 'VS'), fighters.b.box)

    const talk = element('div', 'sd-talkbox')
    talk.setAttribute('aria-live', 'polite')
    const banner = element('div', 'sd-banner')
    const controls = element('div', 'sd-controls')

    arena.append(header)
    if (match.topic) arena.append(element('p', 'sd-topic', `${t.about}: ${match.topic}`))
    arena.append(stage, banner, talk, controls)
    root.replaceChildren(arena)

    const setState = (side, state) => { fighters[side].box.dataset.state = state }
    const setHp = (side, value) => {
        fighters[side].fill.style.width = `${value}%`
        fighters[side].bar.setAttribute('aria-valuenow', value)
    }
    const say = (side, text) => {
        const bubble = element('p', `sd-bubble sd-from-${side}`)
        bubble.append(element('b', '', fighters[side].name), document.createTextNode(text))
        talk.append(bubble)
        talk.scrollTop = talk.scrollHeight
    }
    const reset = () => {
        clear()
        talk.replaceChildren()
        banner.textContent = ''
        arena.classList.remove('sd-over')
        roundLabel.textContent = ''
        sides.forEach((side) => { setState(side, 'calm'); setHp(side, 100); fighters[side].box.classList.remove('sd-hit', 'sd-lunge') })
    }
    const finish = () => {
        const winner = match.winner
        const loser = winner === 'a' ? 'b' : 'a'
        arena.classList.add('sd-over')
        setHp(loser, 0)
        setState(loser, 'ko')
        setState(winner, 'win')
        banner.textContent = `${t.ko} ${t.wins.replace('{name}', fighters[winner].name)}`
        if (match.finale) say(winner, match.finale)
    }

    /* Each step is [what happens, milliseconds before the next step]. */
    const reading = (text = '') => Math.min(5200, 1100 + text.length * 32)
    const steps = () => match.rounds.flatMap((round, i) => {
        const attacker = round.attacker
        const defender = attacker === 'a' ? 'b' : 'a'
        return [
            [() => {
                roundLabel.textContent = `${t.round} ${i + 1}`
                banner.textContent = ''
                talk.replaceChildren()
                sides.forEach((side) => { setState(side, 'calm'); fighters[side].box.classList.remove('sd-hit', 'sd-lunge') })
            }, 500],
            [() => { setState(defender, 'talk'); say(defender, round[defender]) }, reading(round[defender])],
            [() => { setState(defender, 'calm'); setState(attacker, 'talk'); say(attacker, round[attacker]) }, reading(round[attacker])],
            [() => {
                setState(attacker, 'win')
                setState(defender, 'hurt')
                fighters[attacker].box.classList.add('sd-lunge')
                fighters[defender].box.classList.add('sd-hit')
                fighters[defender].damage.textContent = `-${round.damage}`
                setHp(defender, round.hp[defender])
                banner.textContent = round.move
            }, 1700],
        ]
    })
    const play = () => {
        reset()
        let at = 0
        steps().forEach(([run, wait]) => { timers.push(setTimeout(run, at)); at += wait })
        timers.push(setTimeout(finish, at))
        if (loop) timers.push(setTimeout(play, at + 6000))
    }

    if (!loop) {
        const button = (label, onClick) => {
            const node = element('button', '', label)
            node.type = 'button'
            node.addEventListener('click', onClick)
            controls.append(node)
        }
        button(t.again, play)
        button(t.skip, () => {
            reset()
            const last = match.rounds[match.rounds.length - 1]
            roundLabel.textContent = `${t.round} ${match.rounds.length}`
            sides.forEach((side) => setHp(side, last.hp[side]))
            finish()
        })
        if (onOpen && match.url) button(t.open, () => onOpen(match.url))
    }

    root.sdDestroy = () => { clear(); root.replaceChildren() }
    play()

    return { destroy: root.sdDestroy }
}

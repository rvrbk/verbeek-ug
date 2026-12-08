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
    if (species === 'duck') return `<ellipse cx="60" cy="77" rx="22" ry="8" fill="#f29f2e"/>`
    if (['mouse', 'cat', 'dog', 'bear', 'rabbit'].includes(species)) return `<ellipse cx="60" cy="76" rx="19" ry="14" fill="#f3e3d3"/><ellipse cx="60" cy="68" rx="6" ry="4" fill="${INK}"/>`
    return `<path d="M60 62q4 9-3 9" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2" stroke-linecap="round"/>`
}

/** An SVG avatar built from a look (see App\Support\Showdown\Look). Unknown values draw nothing. */
export function drawAvatar(look = {}) {
    const skin = SKIN[look.skin] ?? SKIN.light
    const hair = HAIR[look.hair_color] ?? HAIR.brown
    const outfit = OUTFIT[look.outfit] ?? OUTFIT.blue
    const species = look.species
    const animal = species && species !== 'human'
    const dark = look.skin === 'black' || look.eyewear === 'mask'
    const eye = (x) => `<circle cx="${x}" cy="58" r="6" fill="#fff"/><circle cx="${x + (x < 60 ? 1 : -1)}" cy="59" r="3.2" fill="${INK}"/>`
    const eyewear = {
        glasses: `<g fill="none" stroke="${INK}" stroke-width="2.5"><circle cx="48" cy="58" r="10"/><circle cx="72" cy="58" r="10"/><path d="M58 58h4"/></g>`,
        monocle: `<g fill="none" stroke="#f6c445" stroke-width="2.5"><circle cx="72" cy="58" r="10"/><path d="M80 65L86 100" stroke-width="1.5"/></g>`,
        shades: `<path d="M35 52H85L82 66Q72 70 63 62H57Q48 70 38 66Z" fill="${INK}"/>`,
        eyepatch: `<path d="M33 46L87 66" stroke="${INK}" stroke-width="2.5"/><ellipse cx="72" cy="59" rx="10" ry="9" fill="${INK}"/>`,
    }[look.eyewear] ?? ''
    const mask = look.eyewear === 'mask' ? `<path d="M33 50Q46 44 60 53Q74 44 87 50Q88 66 76 68Q66 68 60 61Q54 68 44 68Q32 66 33 50Z" fill="${INK}"/>` : ''
    const mouthColor = dark && look.eyewear !== 'mask' ? '#eef0f2' : INK
    const facial = {
        beard: `<path d="M34 66Q38 118 60 118Q82 118 86 66Q76 78 70 76Q60 70 50 76Q44 78 34 66Z" fill="${hair}"/>`,
        mustache: `<path d="M60 74Q50 68 40 80Q52 84 60 77Q68 84 80 80Q70 68 60 74Z" fill="${hair}"/>`,
        goatee: `<path d="M50 90Q60 86 70 90Q68 104 60 108Q52 104 50 90Z" fill="${hair}"/>`,
    }[look.facial_hair] ?? ''
    const head = species === 'robot'
        ? `<rect x="31" y="30" width="58" height="62" rx="12" fill="${skin}" stroke="#8d97a6" stroke-width="3"/>`
        : `<ellipse cx="60" cy="62" rx="28" ry="32" fill="${skin}"/>`

    return `<svg viewBox="0 -6 120 146" aria-hidden="true">
<g class="sd-bob">
${animal ? '' : HAIR_BACK[look.hair]?.(hair) ?? ''}
<path d="M18 140Q20 98 46 92H74Q100 98 102 140Z" fill="${outfit}"/>
<path d="M46 92L60 108L74 92Z" fill="${skin}"/>
${ears(species, skin)}
${head}
${animal ? '' : HAIR_FRONT[look.hair]?.(hair) ?? ''}
${mask}
<g class="sd-eyes">${eye(48)}${eye(72)}</g>
<g class="sd-ko" stroke="${mouthColor}" stroke-width="3" stroke-linecap="round"><path d="M43 53l10 10M53 53l-10 10M67 53l10 10M77 53l-10 10"/></g>
${muzzle(species)}
${facial}
<path class="sd-mouth sd-calm" d="M50 82Q60 86 70 82" fill="none" stroke="${mouthColor}" stroke-width="3" stroke-linecap="round"/>
<ellipse class="sd-mouth sd-talk" cx="60" cy="83" rx="8" ry="6" fill="#5c1f24"/>
<path class="sd-mouth sd-hurt" d="M49 86Q60 77 71 86" fill="none" stroke="${mouthColor}" stroke-width="3" stroke-linecap="round"/>
<path class="sd-mouth sd-win" d="M46 79Q60 98 74 79Z" fill="#5c1f24"/>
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
        const avatar = element('div', 'sd-avatar')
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

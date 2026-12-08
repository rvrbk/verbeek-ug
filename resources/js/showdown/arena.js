/*
 * The Showdown arena: avatars and playback, shared by the website and the MCP app.
 * The MCP app inlines this file into its page, so it must not import anything.
 * Match text comes from strangers: it is only ever set with textContent.
 */

/* Terminal colours, all light enough to read on a black panel. */
const SKIN = { pale: '#ffe3cc', light: '#f5c9a0', tan: '#e0a56f', brown: '#c08457', dark: '#a8704c', green: '#8fe063', blue: '#74bdff', yellow: '#ffe24a', grey: '#c3cad5', pink: '#ffb3cb', orange: '#ff9d45', black: '#8d8f9e', white: '#ffffff', red: '#ff5d52' }
const HAIR = { black: '#8b90a3', brown: '#c8844c', blonde: '#ffd76a', red: '#ff6b45', grey: '#b4bcc6', white: '#ffffff', blue: '#5c9bff', green: '#58d47e', pink: '#ff7fb2', orange: '#ff9a3c' }
const OUTFIT = { red: '#ff5d52', blue: '#5c9bff', green: '#58d47e', purple: '#bd82ee', yellow: '#ffcc33', black: '#8b90a3', white: '#f2f2ec', grey: '#aab4c4', orange: '#ff8a2a', brown: '#c8905f', pink: '#ff7fb2' }
const GOLD = '#ffd24a'
const STEEL = '#c3cad5'
const WHITE = '#ffffff'

/* The portrait is a grid of characters; parts are stamped onto it, later ones on top. */
const COLUMNS = 21
const ROWS = 16

/* Stamps are [row, column, text]. Spaces are see-through and "·" blanks out what was there. */
const HAIRSTYLES = {
    short: [[2, 6, '.-~~~~~-.'], [3, 5, '/#########\\']],
    long: [[2, 6, '.-~~~~~-.'], [3, 5, '/#########\\'], ...[4, 5, 6, 7, 8, 9, 10, 11].flatMap((r) => [[r, 3, '(('], [r, 16, '))']])],
    bob: [[2, 6, '.-~~~~~-.'], [3, 4, '/###########\\'], ...[4, 5, 6, 7, 8].flatMap((r) => [[r, 4, '#'], [r, 16, '#']])],
    curly: [[2, 5, '@@@@@@@@@@@'], [3, 4, '@@@@@@@@@@@@@'], ...[4, 5, 6, 7, 8, 9].flatMap((r) => [[r, 4, '@'], [r, 16, '@']])],
    afro: [[0, 6, '@@@@@@@@@'], [1, 4, '@@@@@@@@@@@@@'], [2, 3, '@@@@@@@@@@@@@@@'], [3, 3, '@@@@@@@@@@@@@@@'], ...[4, 5, 6].flatMap((r) => [[r, 3, '@@'], [r, 16, '@@']])],
    bun: [[0, 8, '(@@@)'], [1, 9, "'-'"], [2, 6, '.-~~~~~-.'], [3, 5, '/#########\\']],
    spiky: [[1, 5, '\\|/\\|/\\|/\\|'], [2, 5, '/\\/\\/\\/\\/\\/'], [3, 5, '/#########\\']],
    mohawk: [[0, 9, '/|\\'], [1, 9, '|||'], [2, 9, '|||'], [3, 9, '|||']],
    wild: [[1, 3, '\\ \\ | | | / /'], [2, 3, '~ {#######} ~'], [3, 2, '~~{#########}~~'], ...[4, 5, 6].flatMap((r) => [[r, 3, '~~'], [r, 16, '~~']])],
}

const HATS = {
    crown: [GOLD, [[0, 6, '|\\·/|\\·/|'], [1, 6, '|·V···V·|'], [2, 6, '|__<O>__|']]],
    tophat: [STEEL, [[0, 6, '·_______·'], [1, 6, '|·······|'], [2, 6, '|#######|'], [3, 3, '===============']]],
    wizard: ['#9aa6d8', [[0, 9, '/\\'], [1, 8, '/··\\'], [2, 7, '/··*·\\'], [3, 3, '~~~/_______\\~~~']]],
    pirate: [STEEL, [[1, 6, '_.---._'], [2, 4, '/···(x)···\\'], [3, 3, "'~~~~~~~~~~~~~'"]]],
    cowl: [null, [[0, 5, '|\\·······/|'], [1, 5, '|#\\_____/#|'], [2, 5, '|#########|'], [3, 5, '|#########|'], [4, 5, '|##·····##|'], [5, 5, '#'], [5, 15, '#'], [6, 5, '#'], [6, 15, '#']]],
    helmet: [STEEL, [[0, 9, '{|}'], [1, 7, '_.-"-._'], [2, 5, '/=========\\'], [3, 4, '[===========]']]],
    cap: [null, [[1, 6, '·.-----.·'], [2, 5, '/·······\\··'], [3, 5, '|_________|====']]],
    deerstalker: ['#c8a06a', [[1, 7, '.-+-+-.'], [2, 5, '/##|###|##\\'], [3, 3, '<__|_______|__>']]],
    bicorne: [STEEL, [[0, 7, '_.---._'], [1, 4, '/····(O)····\\'], [2, 3, '/_.-~~~~~~~-._\\']]],
    headband: [null, [[3, 5, '[===<*>===]']]],
    bow: [null, [[1, 7, '|\\_o_/|'], [2, 7, '|/···\\|']]],
    horns: ['#f0e6cc', [[0, 2, '\\'], [0, 18, '/'], [1, 3, '\\\\'], [1, 16, '//'], [2, 4, '\\\\_'], [2, 14, '_//']]],
}

const EARS = {
    mouse: [[0, 2, '.--.'], [1, 1, '(####)'], [2, 2, "'##'"], [0, 15, '.--.'], [1, 14, '(####)'], [2, 15, "'##'"]],
    rabbit: [[0, 6, '/^\\'], [1, 6, '|!|'], [2, 6, '|!|'], [0, 12, '/^\\'], [1, 12, '|!|'], [2, 12, '|!|']],
    cat: [[1, 5, '/\\'], [2, 4, '/ ^\\'], [1, 14, '/\\'], [2, 13, '/^ \\']],
    bear: [[1, 4, '.-.'], [2, 4, '(@)'], [1, 14, '.-.'], [2, 14, '(@)']],
    dog: [4, 5, 6, 7, 8, 9].flatMap((r) => [[r, 3, '{#'], [r, 16, '#}']]),
    alien: [[5, 0, '\\__'], [6, 1, '\\___'], [5, 18, '__/'], [6, 16, '___/']],
    robot: [[0, 10, 'o'], [1, 10, '|'], [2, 10, '|'], [7, 4, '['], [7, 16, ']']],
}

function canvas() {
    const cells = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(null))
    return {
        stamp(color, stamps) {
            stamps.forEach(([row, column, text]) => [...text].forEach((char, i) => {
                if (char !== ' ' && column + i < COLUMNS) cells[row][column + i] = char === '·' ? null : [char, color]
            }))
        },
        svg(className = '') {
            const rows = cells.map((row, y) => {
                if (!row.some(Boolean)) return ''
                const runs = []
                row.forEach((cell) => {
                    const [char, color] = cell ?? ['\u00a0', null]
                    const last = runs[runs.length - 1]
                    if (last && (last.color === color || color === null)) last.text += char
                    else runs.push({ color, text: char })
                })
                const spans = runs.map(({ color, text }) => `<tspan fill="${color ?? 'none'}">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</tspan>`).join('')
                // A fixed length keeps the columns straight whatever monospace font is available
                return `<text x="0" y="${y * 10 + 8}" textLength="${COLUMNS * 6}" lengthAdjust="spacingAndGlyphs">${spans}</text>`
            }).join('')
            return `<g class="${className}">${rows}</g>`
        },
    }
}

/** A coloured ASCII-art avatar built from a look (see App\Support\Showdown\Look). Unknown values draw nothing. */
export function drawAvatar(look = {}) {
    const skin = SKIN[look.skin] ?? SKIN.light
    const hair = HAIR[look.hair_color] ?? HAIR.brown
    const outfit = OUTFIT[look.outfit] ?? OUTFIT.blue
    const species = look.species
    const animal = species && species !== 'human'

    const base = canvas()
    // Shoulders and jacket
    base.stamp(skin, [[11, 8, '|   |']])
    base.stamp(outfit, [[12, 2, '______/'], [12, 12, '\\______'], [13, 1, '/:::::::\\'], [13, 11, '/:::::::\\'], [14, 0, '/:::::::::\\'], [14, 10, '/:::::::::\\'], [15, 0, '|:::::::::'], [15, 11, ':::::::::|']])
    base.stamp(WHITE, [[13, 10, 'V'], [15, 10, '|']])
    // Head
    base.stamp(skin, [[3, 6, '_________'], [4, 5, '/'], [4, 15, '\\'], ...[5, 6, 7, 8, 9].flatMap((r) => [[r, 5, '|'], [r, 15, '|']]), [10, 5, '\\_________/']])
    if (!animal) base.stamp(skin, [[7, 4, '('], [7, 16, ')']])
    if (species === 'robot') base.stamp(STEEL, [[3, 5, '[=========]'], [10, 5, '[=========]']])
    if (animal) base.stamp(skin, EARS[species] ?? [])
    else base.stamp(hair, HAIRSTYLES[look.hair] ?? [])
    const [hatColor, hat] = HATS[look.headwear] ?? [null, []]
    base.stamp(hatColor ?? outfit, hat)

    // Face
    if (species === 'duck') base.stamp('#ffa531', [[7, 8, '_____']])
    else if (animal && species !== 'robot' && species !== 'alien') base.stamp(WHITE, [[7, 9, '(@)']])
    else base.stamp(skin, [[7, 10, '>']])
    if (look.facial_hair === 'mustache') base.stamp(hair, [[7, 7, '_//'], [7, 11, '\\\\_']])
    if (look.facial_hair === 'beard') base.stamp(hair, [[7, 7, '_//'], [7, 11, '\\\\_'], [8, 6, '{{'], [8, 13, '}}'], [9, 6, '\\\\\\|||///'], [10, 6, '\\\\\\|///'], [11, 8, '\\vVv/'], [12, 10, 'v']])
    if (look.facial_hair === 'goatee') base.stamp(hair, [[9, 9, '\\|/'], [10, 10, 'V']])

    const eyes = canvas()
    eyes.stamp(hair, [[5, 7, '__'], [5, 12, '__']])
    eyes.stamp(WHITE, [[6, 8, 'o'], [6, 12, 'o']])
    const eyewear = {
        glasses: [STEEL, [[6, 6, '-(o)-(o)-']]],
        monocle: [GOLD, [[6, 11, '(o)'], [7, 13, '\\'], [8, 14, '!']]],
        shades: [STEEL, [[6, 6, '[###=###]']]],
        mask: [STEEL, [[5, 6, '#########'], [6, 6, '## ### ##']]],
        eyepatch: [STEEL, [[5, 6, '~~~~~'], [6, 11, '(#)']]],
    }[look.eyewear]
    if (eyewear) eyes.stamp(...eyewear)

    const knockedOut = canvas()
    // Glasses and masks stay on, with crosses where the eyes were
    if (eyewear) knockedOut.stamp(...eyewear)
    knockedOut.stamp('#ff5d52', [[6, 8, 'X'], [6, 12, 'X']])

    const mouth = (className, text, column = 9) => {
        const layer = canvas()
        const color = species === 'duck' ? '#ffa531' : '#ff8f87'
        layer.stamp(color, [[8, column, text]])
        return layer.svg(`sd-mouth ${className}`)
    }

    return `<svg viewBox="0 0 ${COLUMNS * 6} ${ROWS * 10}" aria-hidden="true" font-family="ui-monospace, 'DejaVu Sans Mono', Menlo, Consolas, monospace" font-size="10" font-weight="700">
<g class="sd-bob">${base.svg()}${eyes.svg('sd-eyes')}${knockedOut.svg('sd-ko')}
${mouth('sd-calm', '---')}${mouth('sd-talk', '(O)')}${mouth('sd-hurt', '/~~~\\', 8)}${mouth('sd-win', '\\vvv/', 8)}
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

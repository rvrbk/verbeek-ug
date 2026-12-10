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
        ogre: `<path d="M37 52L25 43Q22 50 13 46Q5 38 11 29Q18 22 27 28Q30 32 29 36L40 41Z M83 52L95 43Q98 50 107 46Q115 38 109 29Q102 22 93 28Q90 32 91 36L80 41Z" fill="${skin}"/><ellipse cx="18" cy="36" rx="5" ry="7" transform="rotate(-45 18 36)" fill="#2a0a2e" opacity=".4" stroke="none"/><ellipse cx="102" cy="36" rx="5" ry="7" transform="rotate(45 102 36)" fill="#2a0a2e" opacity=".4" stroke="none"/>`,
        alien: `<path d="M36 58L2 44L34 74Z M84 58L118 44L86 74Z" fill="${skin}"/>`,
        robot: `<path d="M60 30V14" stroke="#8d97a6" stroke-width="4"/><circle cx="60" cy="12" r="6" fill="#ff7a1a"/><rect x="24" y="54" width="10" height="18" rx="3" fill="#8d97a6"/><rect x="86" y="54" width="10" height="18" rx="3" fill="#8d97a6"/>`,
    }[species] ?? `<circle cx="33" cy="62" r="7" fill="${skin}"/><circle cx="87" cy="62" r="7" fill="${skin}"/>`
}

/* Cel shading: flat, hard-edged shadows on the side away from the light, no gradients. */
const shade = (d, opacity = 0.3) => `<path d="${d}" fill="#2a0a2e" opacity="${opacity}" stroke="none"/>`
const gleam = (d, width = 2.2) => `<path d="${d}" fill="none" stroke="#ffe9c9" stroke-width="${width}" opacity=".55"/>`
const ink = (d, width = 1.4, opacity = 1) => `<path d="${d}" fill="none" stroke-width="${width}" opacity="${opacity}"/>`

/* Each face: its outline, and the shadow that falls down the right-hand side of it. */
const FACES = {
    square: ['M33 49C33 23 87 23 87 49L86 70L80 87L70 97H50L40 87L34 70Z', 'M70 30Q86 36 87 49L86 70L80 87L70 97H61L71 86L76 71L68 66L72 56L66 46Z'],
    long: ['M36 48C36 22 84 22 84 48L83 70L77 90L66 103H54L43 90L37 70Z', 'M69 30Q83 36 84 48L83 70L77 90L66 103H59L70 88L74 72L67 66L71 55L66 45Z'],
    round: ['M32 53C32 22 88 22 88 53Q89 78 76 90Q69 96 60 96Q51 96 44 90Q31 78 32 53Z', 'M70 30Q88 38 88 53Q89 78 76 90Q69 96 60 96Q78 82 76 70L68 65L72 55L66 45Z'],
    soft: ['M35 49C35 23 85 23 85 49Q85 70 76 84Q68 97 60 98Q52 97 44 84Q35 70 35 49Z', 'M70 30Q85 37 85 49Q85 70 76 84Q68 97 60 98Q73 84 75 70L69 65L73 54L67 44Z'],
    gaunt: ['M35 48C35 23 85 23 85 48L84 62L76 71L74 90L65 101H55L46 90L44 71L36 62Z', 'M69 30Q84 36 85 48L84 62L76 71L74 90L65 101H59L68 87L69 72L78 60L68 62L72 54L66 45Z'],
    heavy: ['M34 49C34 22 86 22 86 49L91 74Q91 94 71 100H49Q29 94 29 74Z', 'M70 30Q85 36 86 49L91 74Q91 94 71 100H61Q80 90 79 72L69 66L73 55L66 45Z'],
}

const TORSOS = {
    slim: 'M14 142Q17 111 40 102L48 94H72L80 102Q103 111 106 142Z',
    average: 'M3 142Q6 108 34 99L46 93H74L86 99Q114 108 117 142Z',
    huge: 'M-6 142Q-6 98 28 90L45 86H75L92 90Q126 98 126 142Z',
}

/* The mouth at rest carries most of the attitude. */
function restingMouth(mood, soft, line) {
    if (soft) {
        const lift = mood === 'smirk' || mood === 'cocky' ? -3 : 0
        return `<path d="M50 82Q55 79 60 81Q65 78 70 ${81 + lift}Q60 85 50 82Z" fill="#8e1f37" stroke-width="1.2"/><path d="M50 82Q60 85 70 ${81 + lift}Q66 89 60 89Q54 89 50 82Z" fill="#c63f55" stroke-width="1.2"/>`
    }
    return {
        smirk: `<path d="M49 84Q60 86 73 78" fill="none" stroke="${line}" stroke-width="2.8"/>${ink('M73 76Q76 78 75 81')}`,
        scowl: `<path d="M48 87Q53 81 60 82Q67 81 73 87" fill="none" stroke="${line}" stroke-width="2.8"/>`,
        grin: `<path d="M46 79Q60 84 75 78Q70 90 60 91Q50 90 46 79Z" fill="#fff" stroke-width="2"/>${ink('M49 84Q60 87 72 83', 1)}${ink('M55 82V89M61 83V90M67 82V88', 0.8)}`,
        calm: `<path d="M50 83Q60 82 70 83" fill="none" stroke="${line}" stroke-width="2.8"/>`,
        cocky: `<path d="M49 82Q58 87 72 81" fill="none" stroke="${line}" stroke-width="2.8"/>`,
    }[mood] + ink('M55 90Q60 91 65 89', 1.6, 0.5)
}

const BROWS = {
    smirk: 'M38 48L55 51L55 48L40 45Z M82 45L65 50L66 53L82 49Z',
    scowl: 'M37 46L56 55L57 50L39 43Z M83 46L64 55L63 50L81 43Z',
    grin: 'M38 47Q46 42 55 47L54 50Q46 46 39 50Z M82 47Q74 42 65 47L66 50Q74 46 81 50Z',
    calm: 'M38 49L55 49L54 46L40 46Z M82 49L65 49L66 46L80 46Z',
    cocky: 'M38 50L55 51L54 48L39 47Z M82 44L65 45L65 49L82 47Z',
}

function nose(species, face) {
    if (species === 'duck') return `<path d="M35 73Q60 63 85 73Q78 88 60 88Q42 88 35 73Z" fill="#f29f2e"/>${shade('M60 68Q80 68 85 73Q78 88 60 88Q74 80 60 68Z')}${ink('M39 76Q60 82 81 76', 1.8)}`
    if (['mouse', 'cat', 'dog', 'bear', 'rabbit'].includes(species)) return `<ellipse cx="60" cy="79" rx="19" ry="14" fill="#f3e3d3"/>${shade('M60 65Q79 68 79 79Q78 92 60 93Q72 82 60 65Z', 0.2)}<path d="M52 68Q60 64 68 68Q66 75 60 75Q54 75 52 68Z" fill="${INK}"/>${ink('M60 75V79')}`
    const tip = face === 'long' || face === 'gaunt' ? 75 : 72
    return `${shade(`M62 52L68 ${tip}L61 ${tip + 3}L63 ${tip - 3}Z`, 0.35)}${ink(`M63 54L66 ${tip - 2}Q66 ${tip + 2} 61 ${tip + 2}L56 ${tip}`, 2)}${ink(`M53 ${tip - 3}Q52 ${tip + 1} 56 ${tip}`)}${gleam(`M59 56L61 ${tip - 4}`, 1.6)}`
}

function details(detail, face) {
    const dots = (points, r) => points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a0a2e" opacity=".45" stroke="none"/>`).join('')
    if (detail === 'stubble') {
        const points = []
        for (let y = 77; y < 96; y += 3) for (let x = 42 + (y % 2) * 1.5; x < 80; x += 3.4) if (Math.abs(x - 60) + (y - 77) < 28 && !(y < 89 && Math.abs(x - 60) < 13)) points.push([x, y])
        return shade('M40 74Q46 96 60 97Q74 96 80 74Q70 80 60 78Q50 80 40 74Z', 0.14) + dots(points, 0.7)
    }
    if (detail === 'wrinkles') return ink('M46 37Q60 34 74 37M49 42Q60 40 71 42', 1.2, 0.7) + ink('M37 63L42 66M83 63L78 66M50 74Q46 80 46 85M70 74Q74 80 74 85', 1.3, 0.7)
    if (detail === 'scar') return `<path d="M72 40L80 70" fill="none" stroke="#a3384a" stroke-width="2.2"/>${ink('M71 47L78 45M73 55L80 53M76 63L82 61', 1)}`
    if (detail === 'freckles') return dots([[42, 68], [46, 70], [41, 73], [47, 74], [78, 68], [74, 70], [79, 73], [73, 74]], 1.1)
    return ''
}

const HEAD = 'translate(60 78) scale(.74) translate(-60 -97)'

/* A closed hand, knuckles up; "point" sticks the index finger out at the viewer. */
function hand(x, y, skin, angle = 0, point = false) {
    const finger = point ? `<path d="M-9 -4Q-20 -8 -23 0Q-22 8 -13 7L-6 4Z" fill="${skin}"/>${ink('M-19 -1Q-17 2 -18 5', 1)}` : ''
    return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M-11 -7Q-11 -13 -4 -12Q0 -15 4 -12Q9 -13 11 -8L12 6Q8 13 -3 12L-11 7Z" fill="${skin}"/>${shade('M4 -12Q9 -13 11 -8L12 6Q8 13 -3 12Q8 7 4 -12Z')}${ink('M-4 -12L-3 -3M3 -12L4 -3M-11 -1Q-3 3 6 -2', 1.2)}${finger}</g>`
}

/* Arms are what turn a head shot into a poster: the expression decides the pose. */
function arms(mood, huge, skin, outfit) {
    const sleeve = (d, fold) => `<path d="${d}" fill="${outfit}"/>${shade(d, 0.14)}${ink(fold, 1.6, 0.7)}`
    const thick = huge ? 1.12 : 1
    const pose = {
        scowl: () => sleeve('M4 118Q26 108 70 124L92 118L96 134Q70 150 30 142Q4 138 4 118Z', 'M20 122Q40 126 58 134')
            + sleeve('M116 116Q94 108 54 128L30 122L24 138Q52 152 92 144Q118 138 116 116Z', 'M100 122Q80 128 64 138')
            + hand(30, 128, skin, -70) + hand(90, 124, skin, 70),
        cocky: () => sleeve('M92 100Q116 112 112 142H84Q92 124 70 126L52 122L58 102Q74 108 92 100Z', 'M96 114Q88 120 72 116')
            + hand(46, 112, skin, -8, true),
        grin: () => sleeve('M92 104Q122 112 116 134Q110 146 96 142L80 96L100 82Q98 104 110 118Q104 110 92 104Z', 'M100 130Q104 120 98 110')
            + hand(90, 82, skin, -20),
        smirk: () => sleeve('M6 116Q30 110 68 126L94 120L96 136Q70 150 34 144Q6 140 6 116Z', 'M22 122Q42 128 56 136')
            + sleeve('M114 114Q94 110 60 130L40 126L36 140Q62 152 94 144Q116 136 114 114Z', 'M100 122Q82 130 70 140')
            + hand(40, 132, skin, -75),
        calm: () => ink('M24 112Q20 128 24 142M96 112Q100 128 96 142', 2.4),
    }[mood]
    return `<g transform="translate(60 142) scale(${thick}) translate(-60 -142)">${pose()}</g>`
}

/**
 * An SVG avatar built from a look (see App\Support\Showdown\Look), inked and cel shaded like
 * the poster art of open-world crime games. Unknown values draw nothing, and looks saved
 * before a part existed fall back to a plain one.
 */
export function drawAvatar(look = {}) {
    const skin = SKIN[look.skin] ?? SKIN.light
    const hair = HAIR[look.hair_color] ?? HAIR.brown
    const outfit = OUTFIT[look.outfit] ?? OUTFIT.blue
    const species = look.species
    const animal = species && !['human', 'ogre'].includes(species)
    const dark = look.skin === 'black' || look.eyewear === 'mask'
    const line = dark && look.eyewear !== 'mask' ? '#eef0f2' : INK
    const shirt = look.outfit === 'white' ? '#3b3f4a' : '#eeeae0'
    const face = FACES[look.face] ? look.face : 'square'
    const mood = BROWS[look.mood] ? look.mood : 'smirk'
    const huge = look.build === 'huge'
    const soft = !animal && face === 'soft'

    const eye = (x, flip) => `<g transform="translate(${x} 57) scale(${flip} 1)">${shade('M-10 -4Q0 -9 10 -3L9 1Q0 -5 -10 0Z', 0.3)}<path d="M-7.5 0Q-1 -4.5 7.5 -1Q2 4 -7.5 0Z" fill="#f6f1e7" stroke-width="1"/><circle cx=".8" cy="-.4" r="2.5" fill="#3a2a22" stroke="none"/><circle cx=".8" cy="-.4" r="1.2" fill="${INK}" stroke="none"/><circle cx="1.8" cy="-1.4" r=".7" fill="#fff" stroke="none"/>${ink('M-8.5 -.5Q-1 -6 8.5 -1.5', soft ? 2.8 : 2.2)}${ink('M-5 4Q0 6 5 3', 0.9, 0.5)}</g>`
    const browColor = ['white', 'grey', 'blonde'].includes(look.hair_color) ? hair : INK
    const brows = animal && species !== 'alien' ? '' : soft
        ? ink(mood === 'scowl' ? 'M39 46Q48 46 55 52M81 46Q72 46 65 52' : 'M39 49Q47 43 56 48M81 49Q73 43 64 48', 2.4)
        : `<path d="${BROWS[mood]}" fill="${browColor}" stroke-width=".8"/>`

    const eyewear = {
        glasses: `<g fill="none" stroke="${INK}" stroke-width="2.6"><path d="M37 52H55L54 63Q46 67 39 62Z M65 52H83L81 62Q74 67 66 63Z M55 54H65M37 53L32 52M83 53L88 52"/></g>${gleam('M40 55L46 54M68 55L74 54', 1.4)}`,
        monocle: `<g fill="none" stroke="#f6c445" stroke-width="2.4"><circle cx="72" cy="57" r="10"/><path d="M79 64L86 104" stroke-width="1.4"/></g>`,
        shades: `<path d="M34 50H86L84 61Q74 70 63 58H57Q46 70 36 61Z" fill="${INK}"/>${gleam('M39 53L52 53M68 53L81 53')}<path d="M70 52L66 62L74 62L78 52Z" fill="#ff7a1a" opacity=".5" stroke="none"/>`,
        eyepatch: `<path d="M32 43L88 65" stroke="${INK}" stroke-width="2.6"/><path d="M63 51L83 53L80 64Q72 69 65 63Z" fill="${INK}"/>`,
    }[look.eyewear] ?? ''
    const mask = look.eyewear === 'mask' ? `<path d="M33 48Q46 42 60 52Q74 42 87 48Q88 64 76 67Q66 67 60 60Q54 67 44 67Q32 64 33 48Z" fill="${INK}"/>${gleam('M38 50Q46 46 54 52', 1.4)}` : ''
    const facial = {
        beard: `<path d="M34 66Q36 94 46 110L53 106L60 122L67 106L74 110Q84 94 86 66L76 77Q60 71 44 77Z" fill="${hair}"/>${shade('M86 66Q84 94 74 110L67 106L60 122Q74 98 76 77Z')}${ink('M45 86L50 102M55 90L58 108M66 90L65 102M74 84L70 100', 1, 0.45)}`,
        mustache: `<path d="M60 76Q50 72 38 84Q50 84 60 80Q70 84 82 84Q70 72 60 76Z" fill="${hair}"/>`,
        goatee: `<path d="M50 90Q60 86 70 90L67 104L60 112L53 104Z" fill="${hair}"/>${ink('M57 94L59 106M63 94L62 104', 0.9, 0.45)}`,
    }[look.facial_hair] ?? ''

    const [outline, shadow] = FACES[face]
    const head = species === 'robot'
        ? `<path d="M31 40L40 30H80L89 40V82L78 94H42L31 82Z" fill="${skin}"/>${shade('M72 30H80L89 40V82L78 94H64L74 72L68 56Z')}${ink('M31 74H44M76 74H89M52 94V88H68V94', 1.2)}`
        : animal
            ? `<ellipse cx="60" cy="62" rx="29" ry="32" fill="${skin}"/>${shade('M72 33Q89 44 89 62Q89 86 64 94Q80 74 72 33Z')}`
            : `<path d="${outline}" fill="${skin}"/>${shade(shadow)}${shade('M39 68L48 78L43 82Z', 0.18)}${gleam('M40 40Q44 34 52 32')}${gleam('M39 62L44 70', 2.8)}`

    return `<svg viewBox="0 -12 120 152" aria-hidden="true">
<g class="sd-bob" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
<g transform="${HEAD}" stroke-width="3">${animal ? '' : HAIR_BACK[look.hair]?.(hair) ?? ''}</g>
<g transform="translate(60 142) scale(1 1.22) translate(-60 -142)">
<path d="${TORSOS[look.build] ?? TORSOS.average}" fill="${outfit}"/>
${shade('M74 94L87 101Q112 110 115 142H84Q94 116 74 94Z')}${shade('M18 142L26 120L30 142Z M98 116L90 126L96 142Z', 0.22)}
<path d="M46 94L60 124L74 94L66 98L60 105L54 98Z" fill="${shirt}"/>${shade('M60 105L66 98L74 94L60 124Z', 0.22)}
<path d="M46 93L60 124L43 118L48 111L34 101Z M74 93L60 124L77 118L72 111L86 101Z" fill="${outfit}"/>
${shade('M46 93L60 124L43 118L48 111L34 101Z M74 93L60 124L77 118L72 111L86 101Z', 0.22)}
${ink('M60 124V142', 1.6)}
${gleam('M13 136Q17 114 31 107', 3)}
</g>
<g transform="${HEAD}" stroke-width="3">
<path d="${huge ? 'M40 76H80L88 100H32Z' : soft ? 'M50 82H70L72 104H48Z' : 'M46 80H74L77 104H43Z'}" fill="${skin}"/>${shade('M46 84Q60 108 74 84V80H46Z', 0.4)}${soft ? '' : ink('M49 94L54 104M71 94L66 104', 1.2, 0.6)}
${ears(species, skin)}
${head}
${animal ? '' : HAIR_FRONT[look.hair]?.(hair) ?? ''}
${animal ? '' : details(look.detail, face)}
${mask}
<g class="sd-eyes">${eye(47, 1)}${eye(73, -1)}</g>
${brows}
<g class="sd-ko" stroke="${line}" stroke-width="3.2"><path d="M42 52l10 10M52 52l-10 10M68 52l10 10M78 52l-10 10"/></g>
${nose(species, face)}
${facial}
<g class="sd-mouth sd-calm">${restingMouth(mood, soft, line)}</g>
<path class="sd-mouth sd-talk" d="M50 80Q60 77 70 79Q68 91 59 91Q52 90 50 80Z" fill="#4a1519"/>
<path class="sd-mouth sd-hurt" d="M48 88Q60 78 72 86" fill="none" stroke="${line}" stroke-width="3"/>
<g class="sd-mouth sd-win"><path d="M45 79Q60 84 76 76Q73 93 59 94Q49 92 45 79Z" fill="#fff"/>${ink('M48 85Q60 89 73 83', 1.2)}</g>
${eyewear}
${HEADWEAR[look.headwear]?.(hair, outfit) ?? ''}
</g>
${arms(mood, huge, skin, outfit)}
</g></svg>`
}

const LABELS = {
    en: { fight: 'Fight', argue: 'Argument', round: 'Round', ko: 'K.O.!', wins: '{name} wins!', about: 'About', again: 'Play again', skip: 'Skip to the end', open: 'Open replay', fighterHp: 'Health', argueHp: 'Crowd support', might: 'Might', wit: 'Wit', charm: 'Charm', clash: 'Clash', moves: { strike: 'Strike', feint: 'Feint', guard: 'Guard', special: 'Special' }, traits: { brute: 'Brute', tough: 'Tough', opener: 'Opener', finisher: 'Finisher', dodge: 'Dodge', underdog: 'Underdog' } },
    fr: { fight: 'Combat', argue: 'Débat', round: 'Round', ko: 'K.-O. !', wins: 'Victoire de {name} !', about: 'Sujet', again: 'Revoir', skip: 'Aller à la fin', open: 'Ouvrir le replay', fighterHp: 'Santé', argueHp: 'Soutien du public', might: 'Force', wit: 'Esprit', charm: 'Charme', clash: 'Choc', moves: { strike: 'Attaque', feint: 'Feinte', guard: 'Garde', special: 'Spécial' }, traits: { brute: 'Brute', tough: 'Costaud', opener: 'Ouvreur', finisher: 'Finisseur', dodge: 'Esquive', underdog: 'Outsider' } },
    es: { fight: 'Pelea', argue: 'Debate', round: 'Asalto', ko: '¡K.O.!', wins: '¡Gana {name}!', about: 'Tema', again: 'Repetir', skip: 'Ir al final', open: 'Abrir repetición', fighterHp: 'Salud', argueHp: 'Apoyo del público', might: 'Fuerza', wit: 'Ingenio', charm: 'Encanto', clash: 'Choque', moves: { strike: 'Ataque', feint: 'Finta', guard: 'Guardia', special: 'Especial' }, traits: { brute: 'Bruto', tough: 'Duro', opener: 'Abridor', finisher: 'Rematador', dodge: 'Esquiva', underdog: 'Aspirante' } },
    pt: { fight: 'Luta', argue: 'Debate', round: 'Assalto', ko: 'K.O.!', wins: '{name} vence!', about: 'Tema', again: 'Ver de novo', skip: 'Ir para o fim', open: 'Abrir repetição', fighterHp: 'Saúde', argueHp: 'Apoio do público', might: 'Força', wit: 'Engenho', charm: 'Encanto', clash: 'Choque', moves: { strike: 'Ataque', feint: 'Finta', guard: 'Guarda', special: 'Especial' }, traits: { brute: 'Brutamontes', tough: 'Duro', opener: 'Abridor', finisher: 'Finalizador', dodge: 'Esquiva', underdog: 'Azarão' } },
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

    /* A live match is still being played: animate only the newest round, from the health left by the one before. */
    const live = Boolean(match.live)
    const rounds = live ? match.rounds.slice(-1) : match.rounds
    const offset = match.rounds.length - rounds.length
    const start = live && match.rounds.length > 1 ? match.rounds[match.rounds.length - 2].hp : { a: 100, b: 100 }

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
        const stats = fighter.stats
            ? element('div', 'sd-stats', `${t.might} ${fighter.stats.might} · ${t.wit} ${fighter.stats.wit} · ${t.charm} ${fighter.stats.charm}${fighter.trait ? ` · ${t.traits[fighter.trait] ?? ''}` : ''}`)
            : null
        box.append(avatar, damage, element('div', 'sd-name', fighter.name), ...(stats ? [stats] : []), bar)
        fighters[side] = { box, bar, fill, damage, name: fighter.name }
    })
    stage.append(fighters.a.box, element('div', 'sd-vs', 'VS'), fighters.b.box)

    const talk = element('div', 'sd-talkbox')
    talk.setAttribute('aria-live', 'polite')
    const banner = element('div', 'sd-banner')
    const moves = element('div', 'sd-moves')
    const controls = element('div', 'sd-controls')

    arena.append(header)
    if (match.topic) arena.append(element('p', 'sd-topic', `${t.about}: ${match.topic}`))
    arena.append(stage, moves, banner, talk, controls)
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
        moves.textContent = ''
        arena.classList.remove('sd-over')
        roundLabel.textContent = ''
        sides.forEach((side) => { setState(side, 'calm'); setHp(side, start[side]); fighters[side].box.classList.remove('sd-hit', 'sd-lunge') })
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
    const reading = (text = '') => Math.min(7500, 1600 + text.length * 45)
    const steps = () => rounds.flatMap((round, i) => {
        const attacker = round.attacker
        const defender = attacker === 'a' ? 'b' : 'a'
        return [
            [() => {
                roundLabel.textContent = `${t.round} ${offset + i + 1}`
                banner.textContent = ''
                moves.textContent = round.moves
                    ? sides.map((side) => `${fighters[side].name}: ${t.moves[round.moves[side]] ?? round.moves[side]}`).join(' · ') + (round.clash ? ` · ${t.clash}` : '')
                    : ''
                talk.replaceChildren()
                sides.forEach((side) => { setState(side, 'calm'); fighters[side].box.classList.remove('sd-hit', 'sd-lunge') })
            }, 500],
            ...(round[defender] ? [[() => { setState(defender, 'talk'); say(defender, round[defender]) }, reading(round[defender])]] : []),
            ...(round[attacker] ? [[() => { setState(defender, 'calm'); setState(attacker, 'talk'); say(attacker, round[attacker]) }, reading(round[attacker])]] : []),
            [() => {
                setState(attacker, 'win')
                setState(defender, 'hurt')
                fighters[attacker].box.classList.add('sd-lunge')
                fighters[defender].box.classList.add('sd-hit')
                fighters[defender].damage.textContent = `-${round.damage}`
                setHp(defender, round.hp[defender])
                banner.textContent = round.move ?? (round.traits ?? []).map((key) => t.traits[key] ?? '').join(' · ')
            }, 2600],
        ]
    })
    const play = () => {
        reset()
        let at = 0
        steps().forEach(([run, wait]) => { timers.push(setTimeout(run, at)); at += wait })
        if (match.winner) timers.push(setTimeout(finish, at))
        if (loop) timers.push(setTimeout(play, at + 6000))
    }

    if (!loop && !live) {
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

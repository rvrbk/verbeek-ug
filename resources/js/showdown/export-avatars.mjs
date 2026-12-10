/**
 * Renders every built-in character as a poster portrait PNG (the warm panel as {key}-a.png, the cool one as {key}-b.png),
 * with the arena's own drawing code and styles, for pictures made outside the site such as the Lore social posts.
 *
 * node resources/js/showdown/export-avatars.mjs fighters.json output-directory
 * where fighters.json comes from: php artisan tinker --execute 'echo json_encode(App\Support\Showdown\Roster::all());'
 * Needs chromium and ImageMagick on the machine.
 */
import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { drawAvatar } from './arena.js'

const [fightersFile, outDir] = process.argv.slice(2)
if (!fightersFile || !outDir) throw new Error('Usage: export-avatars.mjs fighters.json output-directory')

const here = dirname(fileURLToPath(import.meta.url))
const css = readFileSync(join(here, 'arena.css'), 'utf8')
const fighters = JSON.parse(readFileSync(fightersFile, 'utf8'))
const WIDTH = 300
const COLUMNS = 10

const cells = fighters.flatMap((fighter) => ['a', 'b'].map((side) => ({ key: `${fighter.key}-${side}`, svg: drawAvatar(fighter.look), cool: side === 'b' })))
const [, viewWidth, viewHeight] = cells[0].svg.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/)
const height = Math.round(((WIDTH - 8) * viewHeight) / viewWidth + 8)
const rows = Math.ceil(cells.length / COLUMNS)

const html = `<!doctype html><meta charset="utf-8"><style>${css}
html, body { margin: 0; background: #000; }
.sheet { display: grid; grid-template-columns: repeat(${COLUMNS}, ${WIDTH}px); grid-auto-rows: ${height}px; }
.sheet .sd-portrait { box-sizing: border-box; width: ${WIDTH}px; height: ${height}px; margin: 0; }
</style><div class="sheet">${cells.map((cell) => `<div class="sd-avatar sd-portrait${cell.cool ? ' sd-cool' : ''}">${cell.svg}</div>`).join('')}</div>`

mkdirSync(outDir, { recursive: true })
const page = resolve(outDir, 'sheet.html')
const sheet = resolve(outDir, 'sheet.png')
writeFileSync(page, html)

const shot = spawnSync('chromium', ['--headless', '--disable-gpu', '--hide-scrollbars', `--window-size=${COLUMNS * WIDTH},${rows * height}`, `--screenshot=${sheet}`, pathToFileURL(page).href], { stdio: 'inherit' })
if (shot.status !== 0) throw new Error('chromium failed')

const crop = spawnSync('magick', [sheet, '-crop', `${WIDTH}x${height}`, '+repage', join(outDir, 'tile-%03d.png')], { stdio: 'inherit' })
if (crop.status !== 0) throw new Error('magick failed')

cells.forEach((cell, i) => renameSync(join(outDir, `tile-${String(i).padStart(3, '0')}.png`), join(outDir, `${cell.key}.png`)))
rmSync(page)
rmSync(sheet)
console.log(`${cells.length} portraits of ${WIDTH}x${height} in ${outDir}`)

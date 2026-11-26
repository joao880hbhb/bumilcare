// Membuat file placeholder .png jika belum ada.
// Dijalankan otomatis oleh `npm run dev` dan `npm run build`.
// File yang sudah ada TIDAK akan ditimpa, jadi aset asli kamu aman.

import { deflateSync } from 'node:zlib'
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const imageDir = join(root, 'public', 'assets', 'images')

const names = [
  'avatar-bunda',
  'banner-edukasi',
  'hpl-ilustrasi',
  'mood-bahagia',
  'mood-senang',
  'mood-biasa',
  'mood-sedih',
  'mood-marah',
  'mood-stres',
  'menu-hpl',
  'menu-nutrisi',
  'menu-notes',
  'menu-edukasi',
  'nutrisi-karbohidrat',
  'nutrisi-protein',
  'nutrisi-sayur-buah',
  'nutrisi-kalsium',
  'nutrisi-lemak-sehat',
  'nutrisi-air-putih',
  'edukasi-perut-gender',
  'edukasi-garuk-perut',
  'edukasi-bunuh-hewan',
  'edukasi-handuk-leher',
  'edukasi-bawa-peniti',
  'edukasi-ambang-pintu',
  'edukasi-ikan-bau-amis',
  'edukasi-prematur-normal',
  'edukasi-usia-dini',
  'edukasi-usia-40',
  'edukasi-rawat-bayi',
]

const WIDTH = 320
const HEIGHT = 200

const palette = [
  [255, 240, 243], // background #fff0f3
  [249, 168, 192], // border    #f9a8c0
  [210, 22, 83],   // accent    #d21653
]

// ---------------------------------------------------------------------------
// PNG helper (tanpa dependency)
// ---------------------------------------------------------------------------

const crcTable = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c >>> 0
  }
  return table
})()

function crc32(buffer) {
  let c = 0xffffffff
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length, 0)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([length, body, crc])
}

function pngFromPixels(pixels) {
  const raw = Buffer.alloc(HEIGHT * (1 + WIDTH * 4))
  let p = 0
  for (let y = 0; y < HEIGHT; y++) {
    raw[p++] = 0 // filter: none
    for (let x = 0; x < WIDTH; x++) {
      const i = (y * WIDTH + x) * 4
      raw[p++] = pixels[i]
      raw[p++] = pixels[i + 1]
      raw[p++] = pixels[i + 2]
      raw[p++] = pixels[i + 3]
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(WIDTH, 0)
  ihdr.writeUInt32BE(HEIGHT, 4)
  ihdr[8] = 8  // bit depth
  ihdr[9] = 6  // color type RGBA
  ihdr[10] = 0 // compression
  ihdr[11] = 0 // filter
  ihdr[12] = 0 // interlace

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// ---------------------------------------------------------------------------
// Gambar placeholder: background pink, border putus-putus, lingkaran tengah
// ---------------------------------------------------------------------------

function makePlaceholder() {
  const pixels = Buffer.alloc(WIDTH * HEIGHT * 4)

  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i] = palette[0][0]
    pixels[i + 1] = palette[0][1]
    pixels[i + 2] = palette[0][2]
    pixels[i + 3] = 255
  }

  const setPixel = (x, y, color) => {
    if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return
    const i = (y * WIDTH + x) * 4
    pixels[i] = color[0]
    pixels[i + 1] = color[1]
    pixels[i + 2] = color[2]
    pixels[i + 3] = 255
  }

  // Border putus-putus, tebal 2 px
  for (let x = 8; x < WIDTH - 8; x++) {
    if ((x - 8) % 12 < 7) {
      setPixel(x, 8, palette[1])
      setPixel(x, 9, palette[1])
      setPixel(x, HEIGHT - 9, palette[1])
      setPixel(x, HEIGHT - 10, palette[1])
    }
  }
  for (let y = 8; y < HEIGHT - 8; y++) {
    if ((y - 8) % 12 < 7) {
      setPixel(8, y, palette[1])
      setPixel(9, y, palette[1])
      setPixel(WIDTH - 9, y, palette[1])
      setPixel(WIDTH - 10, y, palette[1])
    }
  }

  // Lingkaran tipis di tengah sebagai penanda "tempat foto"
  const cx = WIDTH / 2
  const cy = HEIGHT / 2
  for (let y = cy - 34; y <= cy + 34; y++) {
    for (let x = cx - 34; x <= cx + 34; x++) {
      const d = Math.hypot(x - cx, y - cy)
      if (d >= 31 && d <= 34) setPixel(Math.round(x), Math.round(y), palette[2])
    }
  }
  for (let y = cy - 8; y <= cy + 8; y++) {
    for (let x = cx - 8; x <= cx + 8; x++) {
      const d = Math.hypot(x - cx, y - cy)
      if (d <= 8) setPixel(Math.round(x), Math.round(y), palette[2])
    }
  }

  return pngFromPixels(pixels)
}

// ---------------------------------------------------------------------------

mkdirSync(imageDir, { recursive: true })

// Bersihkan placeholder lama .svg (sesuai permintaan: semua jadi .png)
for (const file of readdirSync(imageDir)) {
  if (file.endsWith('.svg') && names.includes(file.slice(0, -4))) {
    unlinkSync(join(imageDir, file))
  }
}

const png = makePlaceholder()
let created = 0
for (const name of names) {
  const file = join(imageDir, `${name}.png`)
  // File sementara (SVG/GIF) ditimpa dengan PNG biner asli.
  const head = existsSync(file) ? readFileSync(file).subarray(0, 6).toString('latin1') : ''
  const isTemporary = head.startsWith('<svg') || head === 'GIF89a'
  if (!existsSync(file) || isTemporary) {
    writeFileSync(file, png)
    created++
  }
}

console.log(`[assets] ${created} placeholder PNG dibuat, ${names.length - created} sudah ada.`)

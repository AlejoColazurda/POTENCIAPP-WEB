import { encode } from "uqr"

export type TipoQr = "resenas" | "whatsapp" | "wifi" | "link"

/** Adds https:// when it is missing. Null if it is not a web address. */
export function leerLink(texto: string): string | null {
  const t = texto.trim()
  if (!t || /\s/.test(t)) return null
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(t) ? t : `https://${t}`)
    return /^https?:$/.test(u.protocol) && /\.[a-z]{2,}$/i.test(u.hostname) ? u.href : null
  } catch {
    return null
  }
}

/** The addresses Google gives for writing a review. */
export const esLinkDeResenas = (url: string) =>
  /^https:\/\/(g\.page\/r\/|search\.google\.com\/local\/writereview|(www\.)?google\.[a-z.]+\/maps|maps\.app\.goo\.gl\/|share\.google\/)/i.test(url)

/**
 * Full international number for wa.me. Argentine mobiles are 54 9 + area code +
 * number, without the 0 or the 15 people write by habit. Numbers from other
 * countries need their "+". Null if it cannot be a phone.
 */
export function leerWhatsApp(texto: string): string | null {
  const internacional = texto.trim().startsWith("+")
  let d = texto.replace(/\D/g, "")
  if (internacional && !d.startsWith("54")) return d.length >= 8 && d.length <= 15 ? d : null
  if (d.startsWith("549") && d.length >= 13) d = d.slice(3)
  else if (d.startsWith("54") && d.length >= 12) d = d.slice(2)
  d = d.replace(/^0/, "")
  if (d.length === 12) {
    const area = d.startsWith("11") ? 2 : [4, 3].find((n) => d.slice(n, n + 2) === "15")
    if (area && d.slice(area, area + 2) === "15") d = d.slice(0, area) + d.slice(area + 2)
  }
  return d.length === 10 ? `549${d}` : null
}

export const whatsAppLink = (numero: string, mensaje: string) =>
  `https://wa.me/${numero}${mensaje.trim() ? `?text=${encodeURIComponent(mensaje.trim())}` : ""}`

/** https://github.com/zxing/zxing/wiki/Barcode-Contents */
export function wifi(red: string, clave: string): string {
  const esc = (s: string) => s.replace(/([\\;,":])/g, "\\$1")
  return clave ? `WIFI:T:WPA;S:${esc(red)};P:${esc(clave)};;` : `WIFI:T:nopass;S:${esc(red)};;`
}

type Qr = { path: string; size: number }

/** One path for the whole code. Null when the text does not fit in a QR. */
export function dibujarQr(texto: string): Qr | null {
  try {
    const { data, size } = encode(texto, { ecc: "M", border: 0 })
    let path = ""
    data.forEach((fila, y) => {
      for (let x = 0; x < size; x++) {
        if (!fila[x]) continue
        const desde = x
        while (x + 1 < size && fila[x + 1]) x++
        path += `M${desde} ${y}h${x - desde + 1}v1h-${x - desde + 1}z`
      }
    })
    return { path, size }
  } catch {
    return null
  }
}

const xml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** Splits a text in lines and shrinks it until it fits. Widths are estimated for Arial bold. */
function lineas(texto: string, ancho: number, cuerpo: number, maximo: number) {
  let size = cuerpo
  for (; ; size -= 4) {
    const cabe = Math.floor(ancho / (size * 0.58))
    const out: string[] = []
    for (const palabra of texto.trim().split(/\s+/)) {
      const ultima = out[out.length - 1]
      if (ultima !== undefined && `${ultima} ${palabra}`.length <= cabe) out[out.length - 1] = `${ultima} ${palabra}`
      else out.push(palabra)
    }
    if ((out.length <= maximo && out.every((l) => l.length <= cabe)) || size <= 24) return { out: out.slice(0, maximo), size }
  }
}

export interface Cartel {
  titulo: string
  bajada: string
  negocio: string
  color: string
}

/** Only the code, with the four empty modules every reader needs around it. */
export function svgQr(qr: Qr): string {
  const n = qr.size + 8
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="1200" height="1200" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path transform="translate(4 4)" d="${qr.path}" fill="#000"/></svg>`
}

/** An A4 sign (1050 × 1485 units). The code is always black on white, so it reads well. */
export function svgCartel(qr: Qr, c: Cartel): string {
  const W = 1050
  const texto = (l: string, y: number, size: number, fill: string, weight = 700) =>
    `<text x="${W / 2}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="middle">${xml(l)}</text>`
  const partes: string[] = []

  const t = lineas(c.titulo || " ", 900, 100, 3)
  const altoTitulo = 400
  let y = altoTitulo / 2 - (t.out.length * t.size * 1.12) / 2 + t.size * 0.85
  for (const l of t.out) {
    partes.push(texto(l, y, t.size, "#fff"))
    y += t.size * 1.12
  }

  const lado = 640
  const escala = lado / qr.size
  partes.push(`<g transform="translate(${(W - lado) / 2} 490) scale(${escala})"><path d="${qr.path}" fill="#000" shape-rendering="crispEdges"/></g>`)

  const b = lineas(c.bajada || " ", 880, 50, 2)
  y = 1235
  for (const l of b.out) {
    partes.push(texto(l, y, b.size, "#111", 400))
    y += b.size * 1.25
  }
  if (c.negocio.trim()) {
    const n = lineas(c.negocio, 880, 46, 1)
    partes.push(`<rect x="${W / 2 - 40}" y="1345" width="80" height="6" fill="${c.color}"/>`, texto(n.out[0], 1415, n.size, "#111"))
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 1485" width="${W}" height="1485"><rect width="${W}" height="1485" fill="#fff"/><rect width="${W}" height="${altoTitulo}" fill="${c.color}"/>${partes.join("")}</svg>`
}

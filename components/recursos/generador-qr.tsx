"use client"

import { useId, useState } from "react"
import { Download, Printer } from "lucide-react"
import { dibujarQr, esLinkDeResenas, leerLink, leerWhatsApp, svgCartel, svgQr, whatsAppLink, wifi, type TipoQr } from "@/lib/qr"
import { cn } from "@/lib/utils"

const TIPOS: { id: TipoQr; label: string; titulo: string; bajada: string }[] = [
  { id: "resenas", label: "Reseñas de Google", titulo: "Contanos cómo te fue", bajada: "Escaneá el código y dejá tu reseña en Google" },
  { id: "whatsapp", label: "WhatsApp", titulo: "Escribinos por WhatsApp", bajada: "Escaneá el código y mandanos tu consulta" },
  { id: "wifi", label: "WiFi", titulo: "WiFi para clientes", bajada: "Escaneá el código y conectate sin escribir la clave" },
  { id: "link", label: "Menú, catálogo u otro link", titulo: "Mirá nuestro catálogo", bajada: "Escaneá el código con la cámara del celular" },
]

const COLORES = [
  { value: "#111111", label: "Negro" },
  { value: "#15803d", label: "Verde" },
  { value: "#1d4ed8", label: "Azul" },
  { value: "#b91c1c", label: "Rojo" },
  { value: "#7e22ce", label: "Violeta" },
]

const input =
  "h-12 w-full border border-gray-700 bg-gray-950 px-4 font-ed-sans text-[17px] text-gray-100 outline-none transition-colors placeholder:text-gray-400 focus:border-brand-green focus-visible:ring-2 focus-visible:ring-brand-green/40"
const boton =
  "inline-flex min-h-12 items-center justify-center gap-2 px-5 font-ed-sans font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40"

const dataUrl = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

async function aPng(svg: string, ancho: number, alto: number): Promise<Blob> {
  const img = new Image()
  img.src = dataUrl(svg)
  await img.decode()
  const canvas = document.createElement("canvas")
  canvas.width = ancho
  canvas.height = alto
  canvas.getContext("2d")!.drawImage(img, 0, 0, ancho, alto)
  return new Promise((ok, mal) => canvas.toBlob((b) => (b ? ok(b) : mal(new Error("png"))), "image/png"))
}

function bajar(blob: Blob, nombre: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = nombre
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/** Prints only the sign: a hidden frame with one A4 page. */
function imprimir(svg: string) {
  const f = document.createElement("iframe")
  f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0"
  f.srcdoc = `<!doctype html><title>Cartel</title><style>@page{size:A4;margin:0}html,body{margin:0}svg{display:block;width:100vw;height:auto;max-height:100vh;-webkit-print-color-adjust:exact;print-color-adjust:exact}</style>${svg}`
  f.onload = () => {
    f.contentWindow?.focus()
    f.contentWindow?.print()
    setTimeout(() => f.remove(), 60_000)
  }
  document.body.appendChild(f)
}

/** Everything happens in the browser: nothing the visitor types is sent anywhere. */
export function GeneradorQr() {
  const id = useId()
  const [tipo, setTipo] = useState<TipoQr>("resenas")
  const [v, setV] = useState({ resenas: "", telefono: "", mensaje: "Hola, vi el cartel en el local y quiero consultar por…", red: "", clave: "", link: "", negocio: "" })
  const [textos, setTextos] = useState<Partial<Record<TipoQr, { titulo?: string; bajada?: string }>>>({})
  const [color, setColor] = useState(COLORES[0].value)
  const [error, setError] = useState("")

  const base = TIPOS.find((t) => t.id === tipo)!
  const titulo = textos[tipo]?.titulo ?? base.titulo
  const bajada = textos[tipo]?.bajada ?? base.bajada
  const texto = (k: "titulo" | "bajada", valor: string) => setTextos((t) => ({ ...t, [tipo]: { ...t[tipo], [k]: valor } }))

  const link = leerLink(tipo === "resenas" ? v.resenas : v.link)
  const numero = leerWhatsApp(v.telefono)
  const contenido =
    tipo === "whatsapp" ? (numero ? whatsAppLink(numero, v.mensaje) : null) : tipo === "wifi" ? (v.red.trim() ? wifi(v.red.trim(), v.clave) : null) : link

  const qr = contenido ? dibujarQr(contenido) : null
  // Before there is data the sign shows a sample that cannot be downloaded.
  const muestra = qr ?? dibujarQr("https://www.potenciapp.com/recursos/generador-de-qr")!
  const cartel = svgCartel(muestra, { titulo, bajada, negocio: v.negocio, color })

  const escrito = tipo === "resenas" ? v.resenas : tipo === "whatsapp" ? v.telefono : tipo === "link" ? v.link : v.red
  const aviso = !escrito.trim()
    ? "Es una muestra. Completá los datos para usarlo."
    : !contenido
      ? tipo === "whatsapp"
        ? "Revisá el número: código de área y número, sin 0 ni 15. Por ejemplo, 11 5555 0000."
        : "Revisá la dirección. Tiene que ser como www.tunegocio.com.ar."
      : !qr
        ? "Es demasiado largo para un código. Acortá el texto."
        : ""

  const campo = (k: keyof typeof v, label: string, ayuda: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="font-ed-sans text-[15px] font-semibold text-gray-100">
        {label}
      </label>
      <input
        id={`${id}-${k}`}
        value={v[k]}
        onChange={(e) => setV((p) => ({ ...p, [k]: e.target.value }))}
        aria-describedby={`${id}-${k}-ayuda`}
        autoComplete="off"
        className={cn(input, "mt-2")}
        {...extra}
      />
      <p id={`${id}-${k}-ayuda`} className="mt-2 font-ed-sans text-[14px] leading-[1.45] text-gray-400">
        {ayuda}
      </p>
    </div>
  )

  const guardar = async (que: "cartel" | "qr") => {
    if (!qr) return
    try {
      setError("")
      if (que === "cartel") bajar(await aPng(cartel, 2480, 3508), `cartel-qr-${tipo}.png`)
      else bajar(new Blob([svgQr(qr)], { type: "image/svg+xml" }), `qr-${tipo}.svg`)
    } catch {
      setError("No se pudo descargar. Probá con Imprimir y elegí Guardar como PDF.")
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10">
      <form className="lg:col-span-7 space-y-8" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="font-ed-sans text-[15px] font-semibold text-gray-100">¿Para qué es el código?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TIPOS.map((t) => (
              <label
                key={t.id}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center border px-4 py-2 font-ed-sans text-[15px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-green/60",
                  tipo === t.id ? "border-brand-green bg-brand-green/10 text-gray-100" : "border-gray-700 text-gray-300 hover:border-gray-400",
                )}
              >
                <input type="radio" name={`${id}-tipo`} className="sr-only" checked={tipo === t.id} onChange={() => setTipo(t.id)} />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>

        {tipo === "resenas" && (
          <div>
            {campo("resenas", "Tu link para pedir reseñas", "En la computadora: buscá tu negocio en Google con tu cuenta, tocá Leer reseñas, después Obtener más reseñas, y copiá el link.", { inputMode: "url", placeholder: "https://g.page/r/…/review" })}
            {link && !esLinkDeResenas(link) && (
              <p role="status" className="mt-3 border-l-2 border-amber-400 pl-4 font-ed-sans text-[15px] leading-[1.5] text-gray-100">
                No parece un link de reseñas de Google. Abrilo antes de imprimir y fijate que lleve a tu negocio.
              </p>
            )}
          </div>
        )}
        {tipo === "whatsapp" && (
          <div className="grid grid-cols-1 gap-8">
            {campo("telefono", "Número de WhatsApp", numero ? `El código abre un chat con el +${numero}. Fijate que sea el tuyo.` : "Código de área y número. Si no es de Argentina, empezá con + y el código del país.", { inputMode: "tel", placeholder: "11 5555 0000" })}
            {campo("mensaje", "Mensaje que aparece escrito (opcional)", "La persona lo puede cambiar antes de mandarlo.")}
          </div>
        )}
        {tipo === "wifi" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
            {campo("red", "Nombre de la red", "Igual a como aparece en el celular, con mayúsculas y espacios.")}
            {campo("clave", "Contraseña", "Quien escanea puede verla. Usá la red de invitados, no la de la caja.")}
          </div>
        )}
        {tipo === "link" && campo("link", "Dirección", "Tu menú, catálogo, tienda o Instagram.", { inputMode: "url", placeholder: "www.tunegocio.com.ar" })}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 border-t border-gray-800 pt-8">
          {(["titulo", "bajada"] as const).map((k) => (
            <div key={k}>
              <label htmlFor={`${id}-${k}`} className="font-ed-sans text-[15px] font-semibold text-gray-100">
                {k === "titulo" ? "Título del cartel" : "Texto de abajo"}
              </label>
              <input id={`${id}-${k}`} value={k === "titulo" ? titulo : bajada} maxLength={k === "titulo" ? 60 : 90} onChange={(e) => texto(k, e.target.value)} className={cn(input, "mt-2")} />
            </div>
          ))}
          {campo("negocio", "Nombre de tu negocio (opcional)", "Sale al pie del cartel.", { maxLength: 40 })}
          <fieldset>
            <legend className="font-ed-sans text-[15px] font-semibold text-gray-100">Color</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {COLORES.map((c) => (
                <label
                  key={c.value}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-2 border px-3 font-ed-sans text-[15px] text-gray-100 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-green/60",
                    color === c.value ? "border-brand-green bg-brand-green/10" : "border-gray-700 hover:border-gray-400",
                  )}
                >
                  <input type="radio" name={`${id}-color`} className="sr-only" checked={color === c.value} onChange={() => setColor(c.value)} />
                  <span className="h-4 w-4 border border-gray-400" style={{ background: c.value }} aria-hidden />
                  {c.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </form>

      <div className="lg:col-span-5 self-start lg:sticky lg:top-28">
        <div className="relative mx-auto max-w-[420px] border border-gray-700 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl(cartel)} width={1050} height={1485} alt={`Vista previa del cartel: ${titulo}`} className={cn("block h-auto w-full", !qr && "opacity-40")} />
          {!qr && (
            <span className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 bg-ink px-4 py-2 font-ed-sans text-[15px] font-semibold text-gray-100">Muestra</span>
          )}
        </div>
        <p aria-live="polite" className="mx-auto mt-4 max-w-[420px] font-ed-sans text-[15px] leading-[1.5] text-gray-300">
          {error || aviso || "Listo. Antes de imprimir muchos, escanealo con dos celulares distintos."}
        </p>
        <div className="mx-auto mt-4 grid max-w-[420px] grid-cols-1 gap-3 sm:grid-cols-2">
          <button type="button" disabled={!qr} onClick={() => guardar("cartel")} className={cn(boton, "bg-brand-green text-ink enabled:hover:bg-green-hover sm:col-span-2")}>
            <Download className="h-5 w-5" aria-hidden />
            Descargar el cartel
          </button>
          <button type="button" disabled={!qr} onClick={() => imprimir(cartel)} className={cn(boton, "border border-gray-700 text-gray-100 enabled:hover:border-gray-100")}>
            <Printer className="h-5 w-5" aria-hidden />
            Imprimir
          </button>
          <button type="button" disabled={!qr} onClick={() => guardar("qr")} className={cn(boton, "border border-gray-700 text-gray-100 enabled:hover:border-gray-100")}>
            Solo el código
          </button>
        </div>
      </div>
    </div>
  )
}

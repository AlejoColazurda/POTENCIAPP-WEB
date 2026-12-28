"use client"

import { useId, useState, type ReactNode } from "react"
import { Check, Copy } from "lucide-react"
import { calcularPrecio, desglosar, leerNumero, precioIngenuo, type GananciaSobre } from "@/lib/precio"
import { cn } from "@/lib/utils"

const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 })
const percent = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 })
const $ = (n: number) => money.format(Math.round(n) || 0)

const EJEMPLO = { costo: "8.000", gastos: "500", comision: "10", ganancia: "40", descuento: "10" }
type Campo = keyof typeof EJEMPLO

const inputClass =
  "h-12 w-full border bg-gray-950 font-ed-sans text-lg tabular-nums text-gray-100 outline-none transition-colors focus:border-brand-green focus-visible:ring-2 focus-visible:ring-brand-green/40"

function Opciones<T extends string | number>({
  legend,
  value,
  onChange,
  options,
}: {
  legend: string
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
}) {
  const name = useId()
  return (
    <fieldset>
      <legend className="font-ed-sans text-[15px] font-semibold text-gray-100">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex min-h-11 cursor-pointer items-center border px-4 py-2 font-ed-sans text-[15px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-green/60",
              value === o.value
                ? "border-brand-green bg-brand-green/10 text-gray-100"
                : "border-gray-700 text-gray-300 hover:border-gray-400",
            )}
          >
            <input type="radio" name={name} className="sr-only" checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Renglon({ label, children, strong }: { label: string; children: ReactNode; strong?: boolean }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 py-3", strong ? "text-gray-100" : "text-gray-300")}>
      <dt className={cn("font-ed-sans text-[16px]", strong && "font-semibold")}>{label}</dt>
      <dd className={cn("font-ed-sans text-[16px] tabular-nums", strong && "text-lg font-semibold text-brand-green")}>{children}</dd>
    </div>
  )
}

/** Selling-price calculator. Everything runs in the browser: nothing is sent. */
export function CalculadoraPrecio() {
  const [v, setV] = useState<Record<Campo, string>>(EJEMPLO)
  const [sobre, setSobre] = useState<GananciaSobre>("costo")
  const [iva, setIva] = useState(0)
  const [redondeo, setRedondeo] = useState(100)
  const [tocado, setTocado] = useState(false)
  const [copiado, setCopiado] = useState(false)
  const id = useId()

  const n = Object.fromEntries(Object.entries(v).map(([k, t]) => [k, leerNumero(t)])) as Record<Campo, number>
  const inscripto = iva > 0
  const topes: Partial<Record<Campo, number>> = { comision: 99, descuento: 99, ...(sobre === "precio" ? { ganancia: 99 } : {}) }
  const invalido = (k: Campo) => Number.isNaN(n[k]) || n[k] > (topes[k] ?? Infinity)
  const hayError = (["costo", "gastos", "comision", "ganancia"] as const).some(invalido)

  const datos = { costo: n.costo, gastos: n.gastos, comision: n.comision, ganancia: n.ganancia, sobre, iva, redondeo }
  const r = hayError ? null : calcularPrecio(datos)
  const aviso = hayError
    ? "Revisá los datos marcados: tienen que ser números."
    : !(n.costo + n.gastos > 0)
      ? "Escribí cuánto te cuesta el producto."
      : "Con esa comisión y esa ganancia no hay precio que alcance. Bajá alguna de las dos."

  const conDescuento = r && n.descuento > 0 && !invalido("descuento") ? desglosar(r.precio * (1 - n.descuento / 100), datos) : null
  const atajo = r && sobre === "costo" && (n.comision > 0 || inscripto) ? desglosar(precioIngenuo(datos), datos) : null

  const cambiar = (k: Campo) => (t: string) => {
    setV((p) => ({ ...p, [k]: t }))
    setTocado(true)
  }

  const copiar = async () => {
    if (!r) return
    const texto = [
      `Precio de venta: ${$(r.precio)}`,
      `Costo y gastos: ${$(n.costo + n.gastos)}`,
      `Comisión: ${$(r.comision)}`,
      ...(inscripto ? [`IVA: ${$(r.iva)}`] : []),
      `Me quedan: ${$(r.queda)}`,
    ].join("\n")
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // Clipboard blocked by the browser: the numbers are still on screen.
    }
  }

  const campo = (k: Campo, label: string, ayuda: string, unidad: "$" | "%") => {
    const mal = invalido(k)
    return (
      <div>
        <label htmlFor={`${id}-${k}`} className="font-ed-sans text-[15px] font-semibold text-gray-100">
          {label}
        </label>
        <div className="relative mt-2">
          <span
            aria-hidden
            className={cn("pointer-events-none absolute inset-y-0 flex items-center text-lg text-gray-400", unidad === "$" ? "left-4" : "right-4")}
          >
            {unidad}
          </span>
          <input
            id={`${id}-${k}`}
            inputMode="decimal"
            autoComplete="off"
            value={v[k]}
            onChange={(e) => cambiar(k)(e.target.value)}
            onFocus={(e) => e.target.select()}
            aria-invalid={mal}
            aria-describedby={`${id}-${k}-ayuda`}
            className={cn(inputClass, unidad === "$" ? "pl-9 pr-4" : "pl-4 pr-10", mal ? "border-red-500" : "border-gray-700")}
          />
        </div>
        <p id={`${id}-${k}-ayuda`} className={cn("mt-2 font-ed-sans text-[14px] leading-[1.45]", mal ? "text-red-400" : "text-gray-400")}>
          {mal ? (Number.isNaN(n[k]) ? "Escribí solo números, por ejemplo 8.000 o 10,5." : "Tiene que ser menor que 100.") : ayuda}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10">
      <form className="lg:col-span-7 space-y-8" onSubmit={(e) => e.preventDefault()}>
        {!tocado && (
          <p className="border-l-2 border-brand-green pl-4 font-ed-sans text-[15px] text-gray-300">
            Estos números son un ejemplo. Cambialos por los tuyos.
          </p>
        )}
        <Opciones
          legend="¿Cómo facturás?"
          value={iva}
          onChange={setIva}
          options={[
            { value: 0, label: "Monotributo, o no sumo IVA" },
            { value: 21, label: "Inscripto, IVA 21%" },
            { value: 10.5, label: "Inscripto, IVA 10,5%" },
          ]}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
          {campo("costo", inscripto ? "Costo del producto, sin IVA" : "Costo del producto", inscripto ? "El neto de la factura de tu proveedor." : "Lo que pagaste por una unidad, con todo incluido.", "$")}
          {campo("gastos", inscripto ? "Otros gastos por unidad, sin IVA" : "Otros gastos por unidad", "Bolsa, etiqueta, o el envío si lo pagás vos.", "$")}
          {campo("comision", "Comisión de la venta", "Mercado Libre, Mercado Pago o tarjeta. Si no pagás, poné 0.", "%")}
          {campo("ganancia", "Ganancia que querés", sobre === "costo" ? "Con 40, por cada $100 de costo te quedan $40." : inscripto ? "Con 40, de cada $100 de precio sin IVA te quedan $40." : "Con 40, de cada $100 que cobrás te quedan $40.", "%")}
        </div>
        <Opciones
          legend="Esa ganancia es…"
          value={sobre}
          onChange={setSobre}
          options={[
            { value: "costo", label: "Sobre el costo" },
            { value: "precio", label: "Sobre el precio de venta" },
          ]}
        />
        <Opciones
          legend="Redondear el precio hacia arriba"
          value={redondeo}
          onChange={setRedondeo}
          options={[
            { value: 0, label: "No" },
            { value: 10, label: "A $10" },
            { value: 100, label: "A $100" },
            { value: 1000, label: "A $1.000" },
          ]}
        />
      </form>

      <div className="lg:col-span-5 self-start lg:sticky lg:top-28 border border-gray-700 bg-gray-950 p-6 lg:p-8">
        <div aria-live="polite">
          <p className="ed-label text-gray-400">Tu precio de venta</p>
          {r ? (
            <>
              <p className="mt-2 break-words font-ed-display text-[clamp(40px,5vw,64px)] font-medium leading-none tracking-[-0.04em] tabular-nums">
                {$(r.precio)}
              </p>
              <dl className="mt-6 divide-y divide-gray-800 border-y border-gray-800">
                <Renglon label="Costo y gastos">{$(n.costo + n.gastos)}</Renglon>
                <Renglon label="Comisión">{$(r.comision)}</Renglon>
                {inscripto && <Renglon label="IVA">{$(r.iva)}</Renglon>}
                <Renglon label="Te quedan" strong>{$(r.queda)}</Renglon>
              </dl>
              <p className="mt-3 font-ed-sans text-[15px] leading-[1.5] text-gray-400">
                Es un {percent.format(r.sobreCosto)}% sobre el costo y un {percent.format(r.sobrePrecio)}% sobre el precio
                {inscripto ? " sin IVA" : ""}.
              </p>
            </>
          ) : (
            <p className="mt-3 font-ed-sans text-[17px] leading-[1.5] text-gray-100">{aviso}</p>
          )}
        </div>

        {r && (
          <>
            {atajo && (
              <p className="mt-6 border-l-2 border-gray-600 pl-4 font-ed-sans text-[15px] leading-[1.55] text-gray-300">
                Si solo le sumás {percent.format(n.ganancia)}% al costo, lo venderías a {$(atajo.precio)} y{" "}
                {atajo.queda >= 0 ? `te quedarían ${$(atajo.queda)}` : `perderías ${$(-atajo.queda)}`}.
              </p>
            )}
            <div className="mt-8 border-t border-gray-800 pt-6">
              {campo("descuento", "¿Y si hacés un descuento?", "Por pago en efectivo, por cantidad o en una promo.", "%")}
              {conDescuento && (
                <p aria-live="polite" className="mt-4 font-ed-sans text-[16px] leading-[1.55] text-gray-100">
                  Lo vendés a {$(conDescuento.precio)} y{" "}
                  {conDescuento.queda >= 0 ? `te quedan ${$(conDescuento.queda)}` : `perdés ${$(-conDescuento.queda)}`}, con la
                  misma comisión.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={copiar}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 border border-gray-700 px-5 font-ed-sans font-semibold text-gray-100 transition-colors hover:border-gray-100"
            >
              {copiado ? <Check className="h-5 w-5 text-brand-green" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
              {copiado ? "Copiado" : "Copiar el resultado"}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

/**
 * Selling-price maths for the public calculator. Pure functions, so the
 * numbers can be checked without the UI.
 *
 * The sale commission is charged on the final price, so it cannot be added to
 * the cost: the price has to be solved from it.
 */
export type GananciaSobre = "costo" | "precio"

export interface PrecioInput {
  costo: number
  gastos: number
  /** Percent of the final price kept by the marketplace, card or gateway. */
  comision: number
  /** Percent. */
  ganancia: number
  sobre: GananciaSobre
  /** VAT percent to add; 0 for monotributo, whose costs already include it. */
  iva: number
  /** Round the price up to a multiple of this; 0 keeps the exact price. */
  redondeo: number
}

export interface Desglose {
  precio: number
  comision: number
  iva: number
  /** What is left after cost, expenses, commission and VAT. */
  queda: number
  /** `queda` as a percent of cost + expenses. */
  sobreCosto: number
  /** `queda` as a percent of the price without VAT. */
  sobrePrecio: number
}

const pct = (n: number) => n / 100

/** What a given price leaves. */
export function desglosar(precio: number, i: Pick<PrecioInput, "costo" | "gastos" | "comision" | "iva">): Desglose {
  const base = i.costo + i.gastos
  const neto = precio / (1 + pct(i.iva))
  const comision = precio * pct(i.comision)
  const queda = neto - base - comision
  return {
    precio,
    comision,
    iva: precio - neto,
    queda,
    sobreCosto: base > 0 ? (queda / base) * 100 : 0,
    sobrePrecio: neto > 0 ? (queda / neto) * 100 : 0,
  }
}

/** Price that leaves the wanted profit, or null when no price can. */
export function calcularPrecio(i: PrecioInput): Desglose | null {
  const base = i.costo + i.gastos
  if (!(base > 0)) return null
  const neto = 1 / (1 + pct(i.iva))
  const divisor = (i.sobre === "precio" ? neto * (1 - pct(i.ganancia)) : neto) - pct(i.comision)
  if (divisor <= 0.0001) return null
  const exacto = (i.sobre === "costo" ? base * (1 + pct(i.ganancia)) : base) / divisor
  // The epsilon keeps 13300.000000001 from jumping to the next step.
  const precio = i.redondeo > 0 ? Math.ceil(exacto / i.redondeo - 1e-9) * i.redondeo : exacto
  return desglosar(precio, i)
}

/** The usual shortcut: cost plus a percent, forgetting commission and VAT. */
export const precioIngenuo = (i: Pick<PrecioInput, "costo" | "gastos" | "ganancia">) =>
  (i.costo + i.gastos) * (1 + pct(i.ganancia))

/** Reads "8.000", "8000", "10,5", "$ 1.250,50" and "10.5". Empty is 0; anything else is NaN. */
export function leerNumero(texto: string): number {
  const t = texto.replace(/[\s$%]/g, "")
  if (!t) return 0
  if (!/^\d[\d.,]*$|^,\d+$/.test(t)) return NaN
  if (t.includes(",")) return Number(t.replace(/\./g, "").replace(",", "."))
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) return Number(t.replace(/\./g, ""))
  return Number(t)
}

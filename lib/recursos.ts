import { servicioPath } from "@/lib/servicios"

/**
 * Free resources for shops (Spanish only, like the service pages). Files live
 * in public/recursos and are downloaded without asking for any data.
 */
export const RECURSOS_PATH = "/recursos"
export const recursoPath = (slug: string) => `${RECURSOS_PATH}/${slug}`

type Shot = { src: string; width: number; height: number; alt: string; title: string; desc: string }

export interface Recurso {
  slug: string
  name: string
  /** Short line for the index and llms.txt. */
  summary: string
  format: string
  metaTitle: string
  metaDescription: string
  h1: string
  accent: string
  intro: string
  file: { href: string; label: string; mime: string }
  example: { href: string; label: string }
  note: string
  shots: Shot[]
  steps: { title: string; desc: string }[]
  fits: string[]
  notFits: string[]
  faq: { q: string; a: string }[]
  related: { href: string; label: string }[]
  cta: { title: string; body: string; button: string; waMessage: string; service: { href: string; label: string } }
}

export const RECURSOS: Recurso[] = [
  {
    slug: "control-de-stock-excel",
    name: "Planilla de control de stock en Excel",
    summary: "Cargás productos y movimientos, y te dice qué reponer, qué se vende más y cuánta plata tenés en mercadería.",
    format: "Excel",
    metaTitle: "Planilla de control de stock en Excel gratis para comercios | PotenciApp",
    metaDescription:
      "Descargá gratis una planilla de control de stock en Excel: productos, entradas y salidas, aviso de reposición y resumen del mes. Sin registrarte.",
    h1: "Planilla de control de stock en Excel.",
    accent: "Gratis y lista para usar.",
    intro:
      "Anotás lo que entra y lo que sale, y la planilla te avisa qué tenés que reponer. Sirve para ropa, kioscos, ferreterías o cualquier comercio que hoy lleva el stock en un cuaderno o de memoria.",
    file: {
      href: "/recursos/planilla-control-de-stock-potenciapp.xlsx",
      label: "Descargar la planilla",
      mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
    example: {
      href: "/recursos/planilla-control-de-stock-ejemplo-potenciapp.xlsx",
      label: "Verla con datos de ejemplo",
    },
    note: "Archivo de Excel (.xlsx), 200 KB. No te pedimos el email ni ningún dato.",
    shots: [
      {
        src: "/recursos/planilla-stock-resumen.webp",
        width: 1600,
        height: 659,
        alt: "Hoja Resumen de la planilla, con los productos para reponer y los más vendidos del mes",
        title: "El resumen",
        desc: "Qué se terminó, qué hay que pedir, qué se vende más y cuánta plata tenés en mercadería.",
      },
      {
        src: "/recursos/planilla-stock-productos.webp",
        width: 1600,
        height: 504,
        alt: "Hoja Productos de la planilla, con código, costo, precio, stock y estado de cada producto",
        title: "Los productos",
        desc: "Un renglón por producto, o por talle y color. El estado cambia solo: OK, Reponer o Sin stock.",
      },
      {
        src: "/recursos/planilla-stock-movimientos.webp",
        width: 1600,
        height: 800,
        alt: "Hoja Movimientos de la planilla, con ventas, compras y devoluciones por fecha",
        title: "Los movimientos",
        desc: "Ventas, compras, devoluciones y roturas. Elegís el tipo de una lista y la planilla suma o resta.",
      },
    ],
    steps: [
      {
        title: "Cargá tus productos",
        desc: "Completá las columnas amarillas de la hoja Productos. El código lo inventás vos, corto y sin repetir: REM-NEG-M para la remera negra talle M.",
      },
      {
        title: "Contá lo que tenés hoy",
        desc: "Ponelo en Stock inicial, una sola vez. Es la parte más pesada, así que conviene hacerla con el local cerrado.",
      },
      {
        title: "Definí el mínimo de cada producto",
        desc: "Es la cantidad con la que ya tenés que pedir. Si el proveedor tarda una semana y vendés cinco por semana, el mínimo es cinco o un poco más.",
      },
      {
        title: "Anotá cada venta y cada compra",
        desc: "Un renglón en la hoja Movimientos. Si no podés en el momento, hacelo al cerrar la caja, todos los días.",
      },
      {
        title: "Contá de nuevo una vez por mes",
        desc: "Si no coincide, cargá la diferencia como Sobrante o Faltante. Los faltantes que se repiten te muestran dónde mirar.",
      },
    ],
    fits: ["Tenés hasta 500 productos.", "La carga una persona, o dos que se turnan.", "Vendés en un solo local o por pocos canales."],
    notFits: [
      "Varias personas venden al mismo tiempo.",
      "Anotás más de 100 ventas por día: los 3.000 renglones se llenan en un mes.",
      "Vendés en el local, en tu web y en Mercado Libre, y el stock tiene que coincidir al instante.",
      "Necesitás facturar o leer códigos de barras en la caja.",
    ],
    faq: [
      {
        q: "¿La planilla es gratis de verdad?",
        a: "Sí. La descargás, la usás y la modificás para tu negocio sin pagar y sin dejar tus datos.",
      },
      {
        q: "La abrí y no me deja escribir. ¿Qué hago?",
        a: "Si aparece una barra amarilla que dice Vista protegida, tocá Habilitar edición: Excel la muestra con los archivos descargados de internet. Las celdas grises están bloqueadas a propósito, porque tienen las cuentas. Escribí en las amarillas.",
      },
      {
        q: "¿Puedo usarla en Google Sheets?",
        a: "Podés subirla a Google Drive y abrirla con Hojas de cálculo. La probamos en Excel, así que en Google puede cambiar algún detalle de cómo se ve. Hacé una prueba con pocos productos antes de cargar todo.",
      },
      {
        q: "¿Sirve para talles y colores?",
        a: "Sí. Cargá un renglón por cada combinación, con su propio código. Así sabés que te queda una remera negra M y ninguna L.",
      },
      {
        q: "¿Cuántos productos entran?",
        a: "500 productos y 3.000 movimientos. Cuando se llenen los movimientos, guardá una copia del archivo. Después copiá la columna Stock actual, pegala como valores en Stock inicial y borrá los movimientos para empezar de nuevo.",
      },
    ],
    related: [
      { href: "/blog/excel-o-sistema-a-medida", label: "¿Excel o un sistema? 7 señales de que la planilla ya te quedó chica" },
      { href: "/blog/mercado-libre-y-tienda-propia-stock", label: "Vender en Mercado Libre y en tu tienda sin desordenar el stock" },
      { href: "/blog/copias-de-seguridad-comercio", label: "Copias de seguridad: qué tiene que estar respaldado en tu comercio" },
    ],
    cta: {
      title: "¿La planilla ya te quedó chica?",
      body: "Contanos cómo trabajás hoy. Si te alcanza con un sistema ya hecho, te lo decimos. Si no, te pasamos un precio cerrado por uno a medida.",
      button: "Contarnos tu caso",
      waMessage: "Hola, estoy usando la planilla de stock de PotenciApp y quiero saber si me conviene un sistema.",
      service: { href: servicioPath("sistemas-a-medida"), label: "Ver sistemas a medida" },
    },
  },
]

export const getRecurso = (slug: string) => RECURSOS.find((r) => r.slug === slug)

/** Articles that work as tools: texts to copy and checklists. */
export const PARA_USAR: { href: string; title: string; desc: string; kind: string }[] = [
  {
    href: "/blog/mensajes-whatsapp-para-copiar-comercio",
    title: "25 mensajes de WhatsApp para copiar",
    desc: "Respuestas para precios, envíos, cobros y reclamos.",
    kind: "Textos",
  },
  {
    href: "/blog/empleado-se-va-accesos-checklist",
    title: "Accesos para dar de baja cuando se va un empleado",
    desc: "La lista para revisar el mismo día.",
    kind: "Checklist",
  },
  {
    href: "/blog/proteger-tienda-tiendanube-empretienda",
    title: "Seguridad de tu tienda online",
    desc: "Qué revisar en Tiendanube o Empretienda.",
    kind: "Checklist",
  },
  {
    href: "/blog/como-recibir-proyecto-terminado-checklist",
    title: "Antes del último pago de un proyecto",
    desc: "Qué pedir y qué probar cuando te entregan una web o un sistema.",
    kind: "Checklist",
  },
]

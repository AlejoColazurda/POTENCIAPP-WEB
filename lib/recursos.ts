import { servicioPath } from "@/lib/servicios"

/**
 * Free resources (Spanish only, like the service pages): files to
 * download (public/recursos) and tools that run in the page. None of them asks
 * for any data.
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
  note: string
  /** A download… */
  file?: { href: string; label: string; mime: string }
  example?: { href: string; label: string }
  shots?: Shot[]
  /** …or a tool rendered in the page, with a sample for the index card. */
  tool?: "precio" | "qr"
  preview?: { label: string; value: string }[]
  explain?: { title: string; formula: string; body: string[] }
  steps: { title: string; desc: string }[]
  fits?: string[]
  notFits?: string[]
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
      { href: "/recursos/calcular-precio-de-venta", label: "Calculadora de precio de venta" },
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
  {
    slug: "calcular-precio-de-venta",
    name: "Calculadora de precio de venta",
    summary: "Ponés el costo, la comisión y la ganancia que querés, y te dice a cuánto vender y cuánto te queda.",
    format: "Calculadora",
    metaTitle: "Calculadora de precio de venta gratis: costo, comisión e IVA | PotenciApp",
    metaDescription:
      "Calculá el precio de venta de un producto con costo, gastos, comisión, IVA y ganancia. Te muestra cuánto te queda y qué pasa si hacés un descuento.",
    h1: "Calculadora de precio de venta.",
    accent: "¿Cuánto te queda de verdad?",
    intro:
      "Poné lo que te cuesta el producto, la comisión que pagás y lo que querés ganar. Te decimos a cuánto venderlo y cuánta plata te queda en la mano.",
    note: "Gratis y sin registro. Los números que escribís no salen de tu teléfono o computadora.",
    tool: "precio",
    preview: [
      { label: "Costo y gastos", value: "$ 8.500" },
      { label: "Precio de venta", value: "$ 13.300" },
      { label: "Te quedan", value: "$ 3.470" },
    ],
    explain: {
      title: "Cómo se calcula el precio de venta",
      formula: "Precio = (costo + gastos) × (1 + ganancia) ÷ (1 − comisión)",
      body: [
        "La cuenta que hace casi todo el mundo es costo más un porcentaje. El problema es que la comisión no se cobra sobre el costo: se cobra sobre el precio final. Por eso hay que dividir, y no alcanza con sumar.",
        "Un ejemplo: el producto te cuesta $8.000, gastás $500 en bolsa y etiqueta, pagás 10% de comisión y querés ganar 40% sobre el costo. Sumar 40% da $11.900, pero la comisión se lleva $1.190 y te quedan $2.210, que es un 26%. Para ganar de verdad 40% tenés que venderlo a $13.222.",
        "Si sos responsable inscripto, la calculadora también separa el IVA, que cobrás pero no es tuyo.",
      ],
    },
    steps: [
      { title: "Buscá el costo real", desc: "Es lo que pagás hoy por reponer el producto. Si lo compraste hace tres meses y aumentó, usá el precio nuevo." },
      { title: "Sumá los gastos de cada venta", desc: "Bolsa, caja, etiqueta y el envío, si lo pagás vos. Parece poco, pero en productos baratos se come la ganancia." },
      { title: "Fijate cuánto te descuentan", desc: "Mirá una venta ya cobrada en Mercado Libre o Mercado Pago: dividí lo que te descontaron por el precio y multiplicá por 100. Ese es tu porcentaje." },
      { title: "Compará con el mercado", desc: "Si el precio te da mucho más alto que el de otros, revisá el costo o el proveedor antes de bajar la ganancia." },
    ],
    faq: [
      {
        q: "¿Qué diferencia hay entre ganancia sobre el costo y sobre el precio?",
        a: "Si algo te cuesta $100 y lo vendés a $150, sin comisiones, ganás $50. Eso es 50% sobre el costo y 33% sobre el precio. Son la misma plata contada de dos maneras. Elegí una y usá siempre la misma.",
      },
      {
        q: "¿Qué comisión pongo para Mercado Libre o Mercado Pago?",
        a: "Depende del producto, del tipo de publicación, de las cuotas y de cuándo querés cobrar, y cambia seguido. Lo más seguro es sacarla de una venta tuya reciente, contando también los impuestos que te hayan descontado.",
      },
      {
        q: "¿La ganancia incluye el alquiler y los sueldos?",
        a: "No. Lo que te queda por unidad tiene que alcanzar para pagar esos gastos fijos y después tu sueldo. Para saber cuántas unidades necesitás vender, dividí los gastos fijos del mes por lo que te queda en cada una.",
      },
      {
        q: "¿Cómo la uso si soy responsable inscripto?",
        a: "Elegí tu IVA y cargá el costo, los gastos y la comisión sin IVA. La calculadora lo suma al precio final y te muestra cuánto es. Es una estimación: por otros impuestos, consultá a tu contador.",
      },
      {
        q: "¿Guardan los precios que escribo?",
        a: "No. La cuenta se hace en tu navegador y no nos llega nada. Si querés conservar el resultado, usá el botón Copiar.",
      },
    ],
    related: [
      { href: "/recursos/control-de-stock-excel", label: "Planilla de control de stock en Excel" },
      { href: "/blog/precio-por-privado-perder-ventas", label: "Precio por privado: la frase que te hace perder ventas" },
      { href: "/blog/compras-temu-shein-record-comercio-local", label: "Qué hacer si no podés bajar más el precio" },
    ],
    cta: {
      title: "¿Querés vender por tu propia tienda?",
      body: "Armamos tu tienda online con precios, stock y cobro ordenados desde el primer día. Contanos qué vendés y te pasamos una propuesta con precio cerrado.",
      button: "Contarnos qué vendés",
      waMessage: "Hola, usé la calculadora de precios de PotenciApp y quiero consultar por una tienda online.",
      service: { href: servicioPath("tiendas-online"), label: "Ver tiendas online" },
    },
  },
  {
    slug: "generador-de-qr",
    name: "Generador de carteles con QR",
    summary: "Hacés un cartel A4 para pedir reseñas, abrir tu WhatsApp, dar el WiFi o mostrar el menú. El código no vence.",
    format: "Generador",
    metaTitle: "Generador de QR gratis para reseñas, WhatsApp y WiFi | PotenciApp",
    metaDescription:
      "Creá gratis un cartel con código QR para reseñas de Google, WhatsApp, WiFi o tu menú. Listo para imprimir en A4, no vence y no te pide registro.",
    h1: "Generador de carteles con QR.",
    accent: "Gratis y sin vencimiento.",
    intro:
      "Elegí para qué es, pegá tus datos y descargá el cartel listo para imprimir. Sirve para la caja, las mesas, la vidriera o la bolsa del envío.",
    note: "Gratis y sin registro. Lo que escribís no sale de tu teléfono o computadora, tampoco la clave del WiFi.",
    tool: "qr",
    preview: [
      { label: "Tamaño", value: "A4" },
      { label: "Vence", value: "Nunca" },
      { label: "Escaneos", value: "Sin límite" },
    ],
    steps: [
      { title: "Elegí para qué lo querés", desc: "Un cartel, un solo pedido. Si ponés reseñas, WhatsApp y WiFi juntos, la gente no sabe cuál escanear." },
      { title: "Completá los datos y mirá la muestra", desc: "El título y el texto ya vienen escritos. Cambialos si querés que suenen más a tu negocio." },
      { title: "Escanealo antes de imprimir", desc: "Probalo desde la pantalla con dos celulares distintos y fijate que abra lo que tiene que abrir." },
      { title: "Imprimilo sin recortarle el borde blanco", desc: "El código necesita aire alrededor para que lo lean todos los teléfonos. Si lo plastificás, evitá que le dé el reflejo de una luz." },
      { title: "Ponelo donde la gente espera", desc: "La caja, la mesa o el mostrador de retiro. Y miralo cada tanto, para que nadie le pegue otro código encima." },
    ],
    faq: [
      {
        q: "¿El código QR vence?",
        a: "No. La dirección está dentro del dibujo y no pasa por nuestra web. Va a funcionar mientras exista la página a la que apunta.",
      },
      {
        q: "¿Puedo cambiar la dirección después de imprimirlo?",
        a: "No, porque queda dentro del código. Si creés que va a cambiar, apuntá a una página tuya: después cambiás lo que hay en esa página y el cartel sigue sirviendo.",
      },
      {
        q: "¿Cómo hago un QR para reseñas de Google?",
        a: "Entrá a tu Perfil de Negocio desde una computadora, tocá Leer reseñas y después Obtener más reseñas. Copiá ese link, pegalo acá y descargá el cartel.",
      },
      {
        q: "¿Es seguro poner la clave del WiFi?",
        a: "Quien escanea el código puede ver la clave. Usá una red de invitados, separada de la que usan la caja, las cámaras y las computadoras.",
      },
      {
        q: "¿Puedo ponerle mi logo en el medio?",
        a: "Por ahora no. Un logo tapa parte del código y en algunos celulares deja de leerse. El nombre de tu negocio sale al pie.",
      },
    ],
    related: [
      { href: "/blog/cartel-qr-resenas-google", label: "Cartel con QR para pedir reseñas: qué pedir y qué prohíbe Google" },
      { href: "/blog/google-business-profile-aparecer-en-maps", label: "Cómo aparecer en Google Maps" },
      { href: "/blog/qr-falso-en-tu-local", label: "QR falso en tu local: cómo evitar que te lo cambien" },
    ],
    cta: {
      title: "¿Querés que el QR lleve a tu propia web?",
      body: "Armamos páginas, menús y tiendas que cargan rápido en el celular. Contanos qué vendés y te pasamos una propuesta con precio cerrado.",
      button: "Contarnos tu idea",
      waMessage: "Hola, usé el generador de QR de PotenciApp y quiero consultar por una web para mi negocio.",
      service: { href: servicioPath("tiendas-online"), label: "Ver tiendas online" },
    },
  },
]

export const getRecurso = (slug: string) => RECURSOS.find((r) => r.slug === slug)

type Enlace = { href: string; title: string; desc: string; kind: string }

/** Articles that work as tools: files to download, guides and checklists. */
export const PARA_USAR: { title: string; items: Enlace[] }[] = [
  {
    title: "Planillas y modelos",
    items: [
      { href: "/blog/planilla-caja-diaria-excel", title: "Planilla de caja diaria", desc: "Anotás, contás el efectivo y te dice si la caja cierra.", kind: "Excel" },
      { href: "/blog/planilla-punto-de-equilibrio", title: "Punto de equilibrio", desc: "Cuánto tenés que vender por mes y por día para no perder plata.", kind: "Excel" },
      { href: "/blog/modelo-de-presupuesto-para-clientes", title: "Modelo de presupuesto", desc: "Una hoja A4 con total, seña y vencimiento, para mandar en PDF.", kind: "Excel" },
      { href: "/blog/planilla-fiado-clientes", title: "Planilla de fiado", desc: "Quién te debe, cuánto y desde cuándo.", kind: "Excel" },
      { href: "/blog/planilla-seguimiento-de-clientes", title: "Seguimiento de clientes", desc: "A quién tenés que volver a escribirle hoy.", kind: "Excel" },
      { href: "/blog/cuanto-cobrar-una-torta", title: "Costo de una torta o una receta", desc: "Ingredientes, tu tiempo y el precio por porción.", kind: "Excel" },
      { href: "/blog/cuanto-cobrar-por-hora-freelance", title: "Cuánto vale tu hora", desc: "Con tus gastos, tus impuestos y las horas que de verdad cobrás.", kind: "Excel" },
      { href: "/blog/calendario-comercial-2027-argentina", title: "Calendario comercial 2027", desc: "Feriados y fechas para vender, también para Google Calendar.", kind: "Excel e ICS" },
      { href: "/blog/politica-de-cambios-y-devoluciones-modelo", title: "Política de cambios y devoluciones", desc: "Un modelo para completar, con lo que pide la ley.", kind: "Word" },
      { href: "/blog/cartel-qr-resenas-google", title: "Cómo pedir reseñas con un QR", desc: "Dónde poner el cartel y qué prohíbe Google.", kind: "Guía" },
    ],
  },
  {
    title: "Programas gratis",
    items: [
      { href: "/blog/programas-gratis-open-source-para-negocios", title: "12 programas gratis y de código abierto", desc: "Documentos, fotos, video, contraseñas y PDF.", kind: "Lista" },
      { href: "/blog/everything-buscar-archivos-windows", title: "Everything: encontrar cualquier archivo", desc: "Diez búsquedas para copiar.", kind: "Windows" },
      { href: "/blog/gestor-de-contrasenas-gratis", title: "Gestor de contraseñas gratis", desc: "Bitwarden o KeePassXC: cuál te conviene.", kind: "Comparación" },
      { href: "/blog/unir-dividir-pdf-gratis-sin-subirlos", title: "Unir y dividir PDF sin subirlos", desc: "En tu computadora, sin límites.", kind: "Guía" },
      { href: "/blog/achicar-fotos-sin-perder-calidad", title: "Achicar fotos sin que se vean mal", desc: "Qué medida usar en cada caso.", kind: "Guía" },
      { href: "/blog/pasar-archivos-celular-pc-sin-cable", title: "Pasar archivos del celular a la PC", desc: "Sin cable y sin perder calidad.", kind: "Guía" },
    ],
  },
  {
    title: "Para programadores",
    items: [
      { href: "/blog/herramientas-web-gratis-para-programadores", title: "16 herramientas gratis para programadores", desc: "JSON, regex, APIs, diagramas y rendimiento.", kind: "Lista" },
      { href: "/blog/checklist-seguridad-antes-de-publicar-web", title: "Seguridad antes de publicar una web", desc: "La lista en Markdown, para tu repo.", kind: "Markdown" },
      { href: "/blog/hackatones-2027-online", title: "Hackatones online de 2027", desc: "Fechas confirmadas y link oficial.", kind: "Agenda" },
      { href: "/blog/kit-para-hackaton-48-horas", title: "Kit para un hackatón de 48 horas", desc: "Plan por hora, guion de la demo y README.", kind: "Markdown" },
    ],
  },
  {
    title: "Para copiar y revisar",
    items: [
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
    ],
  },
]

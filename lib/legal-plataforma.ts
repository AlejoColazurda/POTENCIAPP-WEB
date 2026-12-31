import { CONTACT_EMAIL, WA_PHONE } from "@/lib/site"
import { COMPANY } from "@/lib/company"

/**
 * Legal pages of the PotenciApp WhatsApp platform: privacy policy, terms of
 * service and data-deletion instructions. Meta asks for these three URLs in
 * the app settings and in the Tech Provider review, so each one lives on its
 * own stable route (/privacidad, /terminos, /eliminacion-de-datos) instead of
 * an anchor of /legal.
 *
 * Written in Spanish and English only: pt and fr visitors get the English
 * version, which is the one Meta's reviewers read.
 *
 * Every fact here must stay true: the subprocessors are the services the
 * platform really runs on. Update the list and `updated` when that changes.
 */

export type LegalDocKey = "privacidad" | "terminos" | "eliminacion"
export type LegalLang = "es" | "en"
export type LegalBlock = { h: string; p: string[] }
export type LegalDoc = {
  title: string
  updated: string
  intro: string
  blocks: LegalBlock[]
}

export const LEGAL_PATHS: Record<LegalDocKey, string> = {
  privacidad: "/privacidad",
  terminos: "/terminos",
  eliminacion: "/eliminacion-de-datos",
}

export function legalLang(locale: string): LegalLang {
  return locale === "es" ? "es" : "en"
}

/**
 * Canonical and hreflang of a platform legal page. /pt and /fr show the
 * English text, so they point at the English URL instead of at themselves.
 */
export function legalAlternates(key: LegalDocKey, locale: string) {
  const es = LEGAL_PATHS[key]
  const en = `/en${es}`
  return {
    canonical: legalLang(locale) === "es" ? es : en,
    languages: { es, en, "x-default": es },
  }
}

const { address } = COMPANY
const WA = `+${WA_PHONE.slice(0, 2)} ${WA_PHONE.slice(2, 3)} ${WA_PHONE.slice(3, 7)} ${WA_PHONE.slice(7)}`
const ADDRESS = `${address.street}, ${address.locality}, ${address.region}, ${address.countryName}`
const IDENTITY_ES = `${COMPANY.legalName}, CUIT ${COMPANY.cuit}, con domicilio en ${ADDRESS}`
const IDENTITY_EN = `${COMPANY.legalName}, Argentine tax ID (CUIT) ${COMPANY.cuit}, located at ${ADDRESS}`

const AAIP_ES =
  "La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales."
const AAIP_EN =
  "Argentina's Agency for Access to Public Information (Agencia de Acceso a la Información Pública), as the supervisory authority under Law 25,326, handles complaints from anyone whose personal-data rights have been affected."

const DOCS: Record<LegalLang, Record<LegalDocKey, LegalDoc>> = {
  es: {
    privacidad: {
      title: "Política de privacidad",
      updated: "Última actualización: 22 de diciembre de 2026",
      intro: `Esta política explica qué datos trata PotenciApp (${IDENTITY_ES}) cuando una empresa usa nuestra plataforma para gestionar WhatsApp, y cuando alguien visita potenciapp.com o nos contacta.`,
      blocks: [
        {
          h: "1. Qué es la plataforma",
          p: [
            "PotenciApp ofrece a empresas un sistema para atender sus conversaciones de WhatsApp desde un solo lugar: bandeja compartida entre su equipo, varios números, asignación de chats, plantillas de mensajes y, si la empresa lo activa, un asistente con inteligencia artificial que responde consultas.",
            "La empresa conecta su propia cuenta de WhatsApp Business a la plataforma mediante el proceso de registro de Meta (Embedded Signup). La cuenta, los números y la relación con sus clientes siguen siendo de la empresa.",
          ],
        },
        {
          h: "2. Quién decide sobre los datos",
          p: [
            "Cada empresa que usa la plataforma es la responsable de los datos de sus propios clientes y contactos: decide a quién escribir, qué responder y cuánto tiempo guardar la información.",
            "PotenciApp actúa como encargado del tratamiento: procesa esos datos solo para prestarle el servicio a la empresa y según sus instrucciones. Si sos cliente de una empresa que usa PotenciApp y querés ejercer tus derechos, podés dirigirte a esa empresa o escribirnos a nosotros y se lo hacemos llegar.",
          ],
        },
        {
          h: "3. Qué datos tratamos",
          p: [
            "De la empresa: nombre, datos de contacto y facturación, usuarios de su equipo (nombre, email y permisos) y los identificadores de su cuenta de WhatsApp Business que Meta nos entrega al conectarla (identificador de la cuenta y de cada número, nombre visible y el token de acceso que nos autoriza a operar en su nombre).",
            "De las conversaciones: nombre de perfil y número de WhatsApp de cada contacto, el contenido de los mensajes enviados y recibidos (texto, imágenes, audios, documentos y ubicaciones), sus fechas y estados de entrega, y las notas, etiquetas y asignaciones que agregue el equipo de la empresa.",
            "Del sitio web: potenciapp.com no usa cookies de seguimiento ni herramientas de analítica publicitaria. Solo recibimos lo que nos escribís por WhatsApp, email o formularios.",
          ],
        },
        {
          h: "4. Para qué los usamos",
          p: [
            "Para mostrar, enviar y recibir los mensajes de la empresa; ordenar y asignar las conversaciones; generar respuestas con el asistente cuando la empresa lo activa; dar soporte técnico; prevenir abusos y cumplir obligaciones legales y de facturación.",
            "No vendemos ni alquilamos datos. No usamos el contenido de las conversaciones para publicidad ni para entrenar modelos de inteligencia artificial. No le escribimos a los contactos de una empresa por nuestra cuenta.",
          ],
        },
        {
          h: "5. Con quién los compartimos",
          p: [
            "Solo con los proveedores que necesitamos para que la plataforma funcione, que tratan los datos por cuenta nuestra y con obligaciones de confidencialidad y seguridad:",
            "• Meta Platforms (WhatsApp Business Platform): entrega y recepción de los mensajes.",
            "• Supabase: base de datos y almacenamiento de archivos.",
            "• Vercel: alojamiento de la aplicación.",
            "• Anthropic: modelo de inteligencia artificial, solo cuando la empresa activa el asistente; recibe el contenido necesario para redactar la respuesta.",
            "• Groq: transcripción a texto de los mensajes de voz; recibe el audio.",
            "Estos proveedores pueden alojar datos fuera de la Argentina, principalmente en Estados Unidos. También compartimos datos con autoridades cuando una ley o una orden judicial lo exige.",
          ],
        },
        {
          h: "6. Cuánto tiempo los guardamos",
          p: [
            "Mientras la empresa mantenga el servicio activo. Si la empresa da de baja el servicio o desconecta su cuenta, borramos sus conversaciones, contactos y tokens dentro de los 30 días, salvo lo que la ley nos obligue a conservar (por ejemplo, la facturación). Las copias de seguridad se sobrescriben en ese mismo plazo.",
          ],
        },
        {
          h: "7. Cómo los protegemos",
          p: [
            "Las comunicaciones viajan cifradas (HTTPS/TLS). El acceso a los datos de cada empresa está restringido a los usuarios de esa empresa y a las personas de PotenciApp que lo necesitan para darle soporte. Los tokens de acceso de Meta se guardan del lado del servidor y nunca se muestran en el navegador.",
          ],
        },
        {
          h: "8. Tus derechos",
          p: [
            `Podés pedir acceder, rectificar, actualizar o suprimir tus datos en cualquier momento, sin costo, escribiendo a ${CONTACT_EMAIL}. Respondemos dentro de los plazos de la Ley N.º 25.326 de Protección de los Datos Personales. Los pasos para pedir la eliminación están en potenciapp.com/eliminacion-de-datos.`,
            AAIP_ES,
          ],
        },
        {
          h: "9. Cambios y contacto",
          p: [
            `Si cambiamos esta política, actualizamos la fecha de arriba y, si el cambio es importante, se lo avisamos a las empresas que usan la plataforma. Consultas: ${CONTACT_EMAIL} · WhatsApp ${WA}.`,
          ],
        },
      ],
    },
    terminos: {
      title: "Términos y condiciones del servicio",
      updated: "Última actualización: 21 de diciembre de 2026",
      intro: `Estos términos rigen el uso de la plataforma de WhatsApp de PotenciApp (${IDENTITY_ES}) por parte de las empresas que la contratan. Al conectar una cuenta de WhatsApp Business o usar la plataforma, la empresa los acepta. Si además firmamos un contrato, ante cualquier diferencia prevalece el contrato.`,
      blocks: [
        {
          h: "1. El servicio",
          p: [
            "PotenciApp brinda un sistema para que la empresa gestione sus conversaciones de WhatsApp: bandeja compartida, varios números, asignación de chats, plantillas, reportes y, de forma opcional, un asistente con inteligencia artificial. La plataforma usa la WhatsApp Business Platform de Meta; PotenciApp no es parte de Meta ni está respaldada por Meta.",
          ],
        },
        {
          h: "2. La cuenta sigue siendo de la empresa",
          p: [
            "La empresa conecta su propia cuenta de WhatsApp Business mediante el registro de Meta y sigue siendo su titular, igual que de sus números y de sus datos. Puede desconectar la plataforma cuando quiera desde la configuración de su portfolio comercial de Meta o pidiéndonoslo.",
          ],
        },
        {
          h: "3. Qué se compromete a hacer la empresa",
          p: [
            "• Cumplir los Términos de WhatsApp Business, la Política de WhatsApp Business y la Política de Comercio de WhatsApp, además de las leyes aplicables, incluida la Ley N.º 25.326.",
            "• Escribirle solo a personas que le dieron su consentimiento para recibir mensajes y respetar los pedidos de no recibir más.",
            "• No usar la plataforma para spam, fraude, contenido ilegal ni productos o servicios prohibidos por Meta.",
            "• Cuidar los accesos de su equipo y avisarnos si sospecha un uso indebido.",
            "• Revisar lo que responde el asistente de inteligencia artificial y supervisar las conversaciones sensibles: el asistente puede equivocarse.",
          ],
        },
        {
          h: "4. Precios y cargos de Meta",
          p: [
            "El precio del servicio de PotenciApp es el que figure en la propuesta o el contrato aceptado por la empresa. Los cargos de Meta por las conversaciones y los mensajes de WhatsApp los factura Meta directamente a la empresa, con el medio de pago que la empresa cargue en su cuenta de WhatsApp Business.",
          ],
        },
        {
          h: "5. Disponibilidad",
          p: [
            "Hacemos lo razonable para que la plataforma funcione de forma continua, pero depende de servicios de terceros (Meta, alojamiento, proveedores de inteligencia artificial). No respondemos por cortes, cambios de reglas, límites de envío, rechazos de plantillas ni bloqueos de números que decida Meta.",
          ],
        },
        {
          h: "6. Suspensión y baja",
          p: [
            "Podemos suspender el servicio si la empresa incumple estos términos o las políticas de Meta, o si hay riesgo para la plataforma o para terceros, avisándole cuando sea posible. La empresa puede dar de baja el servicio en cualquier momento; al hacerlo, borramos sus datos según la política de privacidad.",
          ],
        },
        {
          h: "7. Responsabilidad",
          p: [
            "La empresa es responsable del contenido de sus mensajes y del trato con sus clientes. En la medida que lo permita la ley, la responsabilidad de PotenciApp por cualquier reclamo vinculado al servicio se limita al monto pagado por la empresa en los últimos tres meses.",
          ],
        },
        {
          h: "8. Datos personales",
          p: [
            "PotenciApp trata los datos de los contactos de la empresa como encargado del tratamiento, solo para prestar el servicio, según la política de privacidad publicada en potenciapp.com/privacidad.",
          ],
        },
        {
          h: "9. Cambios, ley y contacto",
          p: [
            `Podemos actualizar estos términos; los cambios importantes se avisan con anticipación a las empresas que usan la plataforma. Se rigen por las leyes de la República Argentina y, ante un conflicto, son competentes los tribunales ordinarios de la Provincia de Buenos Aires. Contacto: ${CONTACT_EMAIL} · WhatsApp ${WA}.`,
          ],
        },
      ],
    },
    eliminacion: {
      title: "Eliminación de datos",
      updated: "Última actualización: 21 de diciembre de 2026",
      intro:
        "Cómo pedir que PotenciApp borre tus datos, tanto si sos una empresa que usa la plataforma como si sos una persona que le escribió por WhatsApp a una de esas empresas.",
      blocks: [
        {
          h: "Si sos una empresa que usa PotenciApp",
          p: [
            `1. Escribinos a ${CONTACT_EMAIL} desde el email de un administrador de la empresa, con el asunto "Eliminación de datos" y el nombre de la empresa o el número de WhatsApp conectado.`,
            "2. Si además querés cortar el acceso de inmediato, en tu portfolio comercial de Meta entrá a Configuración del negocio → Integraciones comerciales (o Cuentas → Apps) y quitá a PotenciApp.",
            "3. Confirmamos el pedido y borramos las conversaciones, contactos, archivos, usuarios y tokens de tu cuenta dentro de los 30 días. Solo conservamos lo que la ley nos obliga a guardar, como la facturación.",
          ],
        },
        {
          h: "Si le escribiste a una empresa que usa PotenciApp",
          p: [
            "La empresa con la que hablaste es la responsable de tus datos. Podés pedirle a ella que los borre, o escribirnos a nosotros:",
            `1. Mandá un email a ${CONTACT_EMAIL} con el asunto "Eliminación de datos", indicando tu número de WhatsApp y el nombre de la empresa con la que hablaste.`,
            "2. Para protegerte, podemos pedirte que confirmes que el número es tuyo antes de borrar nada.",
            "3. Coordinamos con la empresa y suprimimos tus mensajes y datos de contacto de la plataforma dentro de los plazos de la Ley N.º 25.326, y te confirmamos por email cuando está hecho.",
          ],
        },
        {
          h: "Qué no podemos borrar",
          p: [
            "Los mensajes que ya están en tu teléfono, en el de la empresa o en los servidores de WhatsApp no dependen de PotenciApp. Para eso, podés borrarlos desde la app de WhatsApp o pedírselo a la empresa.",
            AAIP_ES,
          ],
        },
      ],
    },
  },
  en: {
    privacidad: {
      title: "Privacy policy",
      updated: "Last updated: December 22, 2026",
      intro: `This policy explains what data PotenciApp (${IDENTITY_EN}) processes when a business uses our platform to manage WhatsApp, and when someone visits potenciapp.com or contacts us.`,
      blocks: [
        {
          h: "1. What the platform is",
          p: [
            "PotenciApp offers businesses a system to handle their WhatsApp conversations in one place: a shared inbox for their team, multiple phone numbers, chat assignment, message templates and, if the business turns it on, an AI assistant that answers enquiries.",
            "The business connects its own WhatsApp Business account to the platform through Meta's Embedded Signup. The account, the phone numbers and the relationship with its customers remain the business's own.",
          ],
        },
        {
          h: "2. Who decides about the data",
          p: [
            "Each business using the platform is the controller of its own customers' and contacts' data: it decides whom to message, what to answer and how long to keep the information.",
            "PotenciApp acts as a processor: it processes that data only to provide the service to the business and on its instructions. If you are a customer of a business that uses PotenciApp and want to exercise your rights, you can contact that business or write to us and we will pass it on.",
          ],
        },
        {
          h: "3. What data we process",
          p: [
            "About the business: name, contact and billing details, its team's users (name, email and permissions) and the WhatsApp Business account identifiers Meta gives us when it is connected (account and phone number IDs, display name and the access token that authorises us to act on its behalf).",
            "About conversations: each contact's WhatsApp profile name and phone number, the content of messages sent and received (text, images, audio, documents and locations), their timestamps and delivery status, and the notes, labels and assignments added by the business's team.",
            "About the website: potenciapp.com uses no tracking cookies or advertising analytics. We only receive what you send us by WhatsApp, email or forms.",
          ],
        },
        {
          h: "4. What we use it for",
          p: [
            "To display, send and receive the business's messages; organise and assign conversations; generate replies with the assistant when the business enables it; provide technical support; prevent abuse; and meet legal and billing obligations.",
            "We do not sell or rent data. We do not use conversation content for advertising or to train artificial intelligence models. We never message a business's contacts on our own.",
          ],
        },
        {
          h: "5. Who we share it with",
          p: [
            "Only with the providers we need to run the platform, which process data on our behalf under confidentiality and security obligations:",
            "• Meta Platforms (WhatsApp Business Platform): delivering and receiving messages.",
            "• Supabase: database and file storage.",
            "• Vercel: application hosting.",
            "• Anthropic: AI model, only when the business enables the assistant; it receives the content needed to draft the reply.",
            "• Groq: transcription of voice messages into text; it receives the audio.",
            "These providers may store data outside Argentina, mainly in the United States. We also share data with authorities when a law or court order requires it.",
          ],
        },
        {
          h: "6. How long we keep it",
          p: [
            "For as long as the business keeps the service active. If the business cancels the service or disconnects its account, we delete its conversations, contacts and tokens within 30 days, except what the law requires us to keep (such as invoices). Backups are overwritten within the same period.",
          ],
        },
        {
          h: "7. How we protect it",
          p: [
            "Communications are encrypted in transit (HTTPS/TLS). Access to each business's data is restricted to that business's users and to the PotenciApp staff who need it to provide support. Meta access tokens are stored server-side and never exposed to the browser.",
          ],
        },
        {
          h: "8. Your rights",
          p: [
            `You may ask to access, correct, update or delete your data at any time, free of charge, by writing to ${CONTACT_EMAIL}. We reply within the deadlines of Argentina's Personal Data Protection Law 25,326. The steps to request deletion are at potenciapp.com/eliminacion-de-datos.`,
            AAIP_EN,
          ],
        },
        {
          h: "9. Changes and contact",
          p: [
            `If we change this policy we update the date above and, for significant changes, notify the businesses using the platform. Questions: ${CONTACT_EMAIL} · WhatsApp ${WA}.`,
          ],
        },
      ],
    },
    terminos: {
      title: "Terms of service",
      updated: "Last updated: December 21, 2026",
      intro: `These terms govern the use of PotenciApp's WhatsApp platform (${IDENTITY_EN}) by the businesses that subscribe to it. By connecting a WhatsApp Business account or using the platform, the business accepts them. If we also sign a contract, the contract prevails in case of any difference.`,
      blocks: [
        {
          h: "1. The service",
          p: [
            "PotenciApp provides a system for the business to manage its WhatsApp conversations: shared inbox, multiple numbers, chat assignment, templates, reports and, optionally, an AI assistant. The platform uses Meta's WhatsApp Business Platform; PotenciApp is not part of, nor endorsed by, Meta.",
          ],
        },
        {
          h: "2. The account stays the business's",
          p: [
            "The business connects its own WhatsApp Business account through Meta's signup flow and remains the owner of it, of its phone numbers and of its data. It can disconnect the platform at any time from its Meta business portfolio settings or by asking us.",
          ],
        },
        {
          h: "3. What the business agrees to",
          p: [
            "• Comply with the WhatsApp Business Terms of Service, the WhatsApp Business Messaging Policy and the WhatsApp Commerce Policy, as well as applicable law, including Argentine Law 25,326.",
            "• Message only people who have opted in to receive messages, and honour requests to stop.",
            "• Not use the platform for spam, fraud, illegal content or goods and services prohibited by Meta.",
            "• Keep its team's credentials safe and tell us if it suspects misuse.",
            "• Review what the AI assistant replies and supervise sensitive conversations: the assistant can make mistakes.",
          ],
        },
        {
          h: "4. Pricing and Meta charges",
          p: [
            "The price of PotenciApp's service is the one stated in the proposal or contract accepted by the business. Meta's charges for WhatsApp conversations and messages are billed by Meta directly to the business, using the payment method the business adds to its WhatsApp Business account.",
          ],
        },
        {
          h: "5. Availability",
          p: [
            "We make reasonable efforts to keep the platform running continuously, but it depends on third-party services (Meta, hosting, AI providers). We are not liable for outages, rule changes, sending limits, template rejections or number restrictions decided by Meta.",
          ],
        },
        {
          h: "6. Suspension and termination",
          p: [
            "We may suspend the service if the business breaches these terms or Meta's policies, or if there is a risk to the platform or to third parties, giving notice where possible. The business may cancel the service at any time; when it does, we delete its data as described in the privacy policy.",
          ],
        },
        {
          h: "7. Liability",
          p: [
            "The business is responsible for the content of its messages and for its dealings with its customers. To the extent permitted by law, PotenciApp's liability for any claim related to the service is limited to the amount paid by the business in the last three months.",
          ],
        },
        {
          h: "8. Personal data",
          p: [
            "PotenciApp processes the business's contacts' data as a processor, only to provide the service, under the privacy policy published at potenciapp.com/privacidad.",
          ],
        },
        {
          h: "9. Changes, law and contact",
          p: [
            `We may update these terms; significant changes are announced in advance to the businesses using the platform. They are governed by the laws of the Argentine Republic, and the ordinary courts of the Province of Buenos Aires have jurisdiction over any dispute. Contact: ${CONTACT_EMAIL} · WhatsApp ${WA}.`,
          ],
        },
      ],
    },
    eliminacion: {
      title: "Data deletion",
      updated: "Last updated: December 21, 2026",
      intro:
        "How to ask PotenciApp to delete your data, whether you are a business using the platform or a person who messaged one of those businesses on WhatsApp.",
      blocks: [
        {
          h: "If you are a business using PotenciApp",
          p: [
            `1. Email ${CONTACT_EMAIL} from an administrator's address at your business, with the subject "Data deletion" and your business name or the connected WhatsApp number.`,
            "2. To cut off access immediately as well, go to your Meta business portfolio → Business settings → Business integrations (or Accounts → Apps) and remove PotenciApp.",
            "3. We confirm the request and delete your account's conversations, contacts, files, users and tokens within 30 days. We keep only what the law requires, such as invoices.",
          ],
        },
        {
          h: "If you messaged a business that uses PotenciApp",
          p: [
            "The business you talked to is the controller of your data. You can ask it to delete it, or write to us:",
            `1. Email ${CONTACT_EMAIL} with the subject "Data deletion", stating your WhatsApp number and the name of the business you talked to.`,
            "2. To protect you, we may ask you to confirm the number is yours before deleting anything.",
            "3. We coordinate with the business, delete your messages and contact details from the platform within the deadlines of Argentine Law 25,326, and confirm by email when it is done.",
          ],
        },
        {
          h: "What we cannot delete",
          p: [
            "Messages already on your phone, on the business's phone or on WhatsApp's servers are outside PotenciApp's control. You can delete those from the WhatsApp app or ask the business.",
            AAIP_EN,
          ],
        },
      ],
    },
  },
}

export function legalDoc(key: LegalDocKey, locale: string): LegalDoc {
  return DOCS[legalLang(locale)][key]
}

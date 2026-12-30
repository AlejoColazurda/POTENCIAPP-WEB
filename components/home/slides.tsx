import Image from "next/image"
import { ArrowRight, ArrowUpRight, CalendarDays, Check, FileCheck, LockKeyhole, Plus, ReceiptText, ShieldCheck } from "lucide-react"
import { getLocale, getTranslations } from "next-intl/server"
import { renderSVG } from "uqr"
import { Link } from "@/i18n/navigation"
import { ANCHOR, PhotoCard, SLIDE, SplitSlide, Title, WRAP, green } from "@/components/home/ui"
import { IntroVideo } from "@/components/home/intro-video"
import { ServicePickerButton } from "@/components/home/service-picker-button"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { COMPANY } from "@/lib/company"
import { PROJECTS, type ProjectKey } from "@/lib/projects"
import { SERVICE_PATHS, serviceRowId, type ServiceKey } from "@/lib/service-links"
import { SERVICIOS_PATH } from "@/lib/servicios"
import { BOOKING_URL, CONTACT_EMAIL, WA_PHONE, whatsAppUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

const BUTTON =
  "inline-flex min-h-14 items-center justify-center gap-3 px-6 text-center text-[17px] font-semibold transition-colors duration-200"

export async function HeroSlide() {
  const t = await getTranslations("home.hero")
  const tContact = await getTranslations("contact")
  // Companies abroad book a call; WhatsApp is the habit here.
  const bookingFirst = (await getLocale()) === "en"

  return (
    <section className={cn(SLIDE, "min-h-svh bg-gray-950 text-white lg:justify-center")}>
      <div className="relative min-h-[max(220px,40svh)] flex-1 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[57%]">
        <Image
          src="/home/equipo-festejo.jpg"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 57vw, 100vw"
          className="object-cover object-[70%_center] lg:object-[62%_center]"
        />
        {/* Phones: the photo melts into the text below. */}
        <span aria-hidden className="absolute inset-x-0 -bottom-px top-0 bg-gradient-to-b from-transparent from-60% to-gray-950 lg:hidden" />
      </div>
      <span
        aria-hidden
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0A0A0A_43%,rgba(10,10,10,.6)_56%,rgba(10,10,10,0)_72%)] lg:block"
      />
      {/* Keeps the transparent header readable over the photo. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent lg:h-44" />

      <div className={cn(WRAP, "relative pb-10 pt-4 lg:pb-16 lg:pt-28")}>
        <div className="lg:w-[52%]">
          <Title as="h1" className="lg:text-[clamp(2rem,min(4vw,7.4svh),3.75rem)]">
            {t.rich("title", { v: green, br: () => <br /> })}
          </Title>
          <p className="mt-5 max-w-[30ch] text-lg leading-[1.4] lg:mt-7 lg:text-[26px]">{t("text")}</p>
          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:gap-3 lg:mt-10">
            <a
              href={bookingFirst ? BOOKING_URL : whatsAppUrl(tContact("waGreeting"))}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(BUTTON, "bg-brand-green text-ink hover:bg-green-hover")}
            >
              {bookingFirst ? (
                <CalendarDays aria-hidden className="h-5 w-5 shrink-0" />
              ) : (
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
              )}
              {tContact(bookingFirst ? "ctaBooking" : "ctaWhatsApp")}
            </a>
            {/* A quiet link on phones: a second full-width button would sit under the floating one. */}
            <a
              href="#proyectos"
              className={cn(
                BUTTON,
                "gap-2 self-start px-0 hover:text-brand-green sm:border sm:border-white/50 sm:px-6 sm:hover:border-white sm:hover:bg-white sm:hover:text-ink",
              )}
            >
              {t("projects")}
              <ArrowRight aria-hidden className="h-5 w-5 sm:hidden" strokeWidth={2.25} />
            </a>
          </div>
          <ul className="mt-6 flex flex-col gap-x-7 gap-y-1.5 text-[16px] font-medium leading-[1.35] sm:flex-row sm:flex-wrap lg:mt-9">
            {(t.raw("proof") as string[]).map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden className="h-5 w-5 shrink-0 text-brand-green" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export async function ProblemSlide() {
  const t = await getTranslations("home.problema")
  return (
    <SplitSlide
      wide
      image="/home/problema.jpg"
      imageClassName="grayscale contrast-105 object-[52%_center]"
      className="bg-gray-950 text-white"
    >
      <Title>{t("title")}</Title>
      <ul className="mt-8 text-[19px] font-semibold leading-[1.3] lg:mt-10 lg:text-[28px]">
        {(t.raw("items") as string[]).map((item) => (
          <li key={item} className="border-t-2 border-white py-4 lg:py-[min(1.3rem,2.6svh)]">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 font-ed-display text-xl font-bold tracking-[-0.02em] lg:text-[27px]">
        <span className="bg-brand-green px-2 py-0.5 text-ink">{t("answer")}</span>
      </p>
    </SplitSlide>
  )
}

/**
 * Three fixed-scope offers, the entry point for companies. They are the only
 * delivery times the site publishes; prices stay out.
 */
export async function OffersSlide() {
  const t = await getTranslations("home.formas")
  const bookingFirst = (await getLocale()) === "en"
  return (
    <section id="formas" className={cn("bg-gray-100 text-ink", ANCHOR)}>
      <div className={cn(WRAP, "py-14 lg:py-28")}>
        <Title className="max-w-[20ch] lg:text-[clamp(1.75rem,3.6vw,3.25rem)]">{t("title")}</Title>
        <ul className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {(t.raw("items") as { title: string; time: string; text: string }[]).map((offer) => (
            <li key={offer.title} className="flex flex-col items-start bg-white p-5 lg:p-7">
              <p className="bg-brand-green px-2.5 py-1 text-[17px] font-semibold leading-[1.3]">{offer.time}</p>
              <h3 className="mt-5 font-ed-display text-xl font-bold text-balance leading-[1.2] tracking-[-0.02em] lg:text-2xl">
                {offer.title}
              </h3>
              <p className="mb-5 mt-3 text-[17px] leading-[1.5]">{offer.text}</p>
              <a
                href={bookingFirst ? BOOKING_URL : whatsAppUrl(t("waMessage", { offer: offer.title }))}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold underline decoration-brand-green decoration-[3px] underline-offset-[6px]"
              >
                {t("cta")}
                <span className="sr-only">: {offer.title}</span>
                <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.25} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const GAINS = [
  { key: "ventas", image: "/home/mas-ventas.jpg", position: "object-[52%_center]" },
  { key: "tiempo", image: "/home/mas-tiempo.jpg", position: "object-[44%_center]" },
  { key: "control", image: "/home/mas-control.jpg", position: "object-[center_30%]" },
  { key: "calma", image: "/home/mas-calma.jpg", position: "object-[45%_center]" },
] as const

export async function GainsSlide() {
  const t = await getTranslations("home.ganas")
  return (
    <section className={cn(SLIDE, "bg-white text-ink")}>
      <div className={cn(WRAP, "flex flex-1 flex-col py-14 lg:pb-14 lg:pt-28")}>
        <Title>{t("title")}</Title>
        <ul className="mt-8 grid flex-1 grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {GAINS.map((g) => (
            <li key={g.key} className="group relative min-h-[270px] overflow-hidden bg-black sm:min-h-[380px]">
              <PhotoCard
                image={g.image}
                title={t(`items.${g.key}.title`)}
                text={t(`items.${g.key}.text`)}
                sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
                imageClassName={g.position}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Black band between two white slides: the company video, on demand. */
export async function VideoSlide() {
  const t = await getTranslations("home.video")
  return (
    <section id="video" className={cn("bg-gray-950 text-white", ANCHOR)}>
      <div className={cn(WRAP, "grid items-center gap-9 py-14 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-20")}>
        <div>
          <Title>{t.rich("title", { v: green })}</Title>
          <p className="mt-5 max-w-[34ch] text-lg leading-[1.45] lg:mt-7 lg:text-[24px]">{t("text")}</p>
        </div>
        <IntroVideo label={t("label")} playLabel={t("play")} />
      </div>
    </section>
  )
}

/**
 * Six cards cover every service. `services[0]` is where the card leads; the
 * rest only lend their anchor, because outside Spanish the menu links to
 * `#servicio-<key>` on this page (detail pages exist in Spanish only).
 */
const SERVICES: { key: string; image: string; position?: string; services: ServiceKey[] }[] = [
  { key: "tiendas", image: "/home/tiendas-online.jpg", position: "object-[center_40%]", services: ["ecommerce", "sitios", "mercadolibre"] },
  { key: "apps", image: "/home/apps.jpg", services: ["apps"] },
  { key: "sistemas", image: "/home/sistemas.jpg", services: ["sistemas", "consultoria"] },
  { key: "ia", image: "/home/automatizacion.jpg", position: "object-[center_35%]", services: ["ia", "automatizaciones"] },
  { key: "publicidad", image: "/home/publicidad.jpg", services: ["marketing", "redes"] },
  { key: "seguridad", image: "/home/seguridad.jpg", services: ["ciberseguridad", "infraestructura"] },
]

export async function ServicesSlide() {
  const t = await getTranslations("home.servicios")
  const tMenu = await getTranslations("megaMenu")
  const tPicker = await getTranslations("servicePicker")
  const es = (await getLocale()) === "es"

  const cardClass = "group absolute inset-0 block focus-visible:outline-4 focus-visible:-outline-offset-4"
  const allClass =
    "group mt-6 inline-flex min-h-11 items-center gap-2 self-start text-[17px] font-semibold underline decoration-brand-green decoration-[3px] underline-offset-[6px]"
  const arrow = (
    <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.25} />
  )

  return (
    <section id="soluciones" className={cn(SLIDE, "bg-white text-ink")}>
      <div className={cn(WRAP, "flex flex-1 flex-col py-14 lg:pb-8 lg:pt-28")}>
        <Title>{t("title")}</Title>
        <ul className="mt-8 grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map((s) => {
            const title = t(`items.${s.key}.title`)
            const card = (
              <PhotoCard
                image={s.image}
                title={title}
                text={t(`items.${s.key}.text`)}
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                imageClassName={s.position}
                icon={
                  <ArrowUpRight
                    aria-hidden
                    className="h-6 w-6 shrink-0 text-brand-green transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.25}
                  />
                }
              />
            )
            return (
              <li key={s.key} className="relative min-h-[168px] overflow-hidden bg-black lg:min-h-[190px]">
                {s.services.map((key) => (
                  <span key={key} id={serviceRowId(key)} aria-hidden className="absolute top-0" />
                ))}
                {es ? (
                  <Link href={SERVICE_PATHS[s.services[0]]} className={cardClass}>
                    {card}
                  </Link>
                ) : (
                  <a
                    href={whatsAppUrl(tPicker("message", { service: title }))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {card}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
        {es ? (
          <Link href={SERVICIOS_PATH} className={allClass}>
            {tMenu("allServices")}
            {arrow}
          </Link>
        ) : (
          <ServicePickerButton className={allClass}>
            {tMenu("allServices")}
            {arrow}
          </ServicePickerButton>
        )}
      </div>
    </section>
  )
}

export async function PromiseSlide() {
  const t = await getTranslations("home.promesa")
  return (
    <section className={cn(SLIDE, "min-h-[88svh] justify-end bg-gray-950 text-white")}>
      <Image src="/home/equipo-trabajo.jpg" alt="" fill sizes="100vw" className="object-cover object-[center_30%]" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-gray-950/25 to-gray-950/95 to-70%" />
      <div className={cn(WRAP, "relative pb-14 pt-28 lg:pb-16")}>
        <Title className="[&>span]:block">{t.rich("title", { v: green })}</Title>
        <p className="mt-5 max-w-[62ch] text-lg leading-[1.45] lg:mt-7 lg:text-[24px]">{t("text")}</p>
      </div>
    </section>
  )
}

/** The founders, as in the commercial deck: real photos, never stock. */
export async function TeamSlide() {
  const t = await getTranslations("home.equipo")
  return (
    <section id="equipo" className={cn(SLIDE, "bg-white text-ink lg:grid lg:grid-cols-[42%_58%]")}>
      <div className="flex flex-col justify-center px-4 py-14 md:px-8 lg:pb-14 lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] lg:pr-12 lg:pt-28">
        <Title className="lg:text-[clamp(1.75rem,min(3.4vw,7svh),3.25rem)]">{t("title")}</Title>
        <p className="mt-5 max-w-[30ch] text-balance text-lg leading-[1.45] lg:mt-7 lg:text-[24px]">{t("text")}</p>
        <p className="mt-4 text-lg font-semibold lg:text-[24px]">{t("close")}</p>
      </div>
      {/* The top padding keeps the fixed header off their heads. */}
      <ul className="grid grid-cols-2 gap-1.5 lg:pt-20">
        {COMPANY.founders.map((f) => (
          <li key={f.name} className="flex flex-col bg-gray-950 text-white">
            <div className="relative aspect-[4/5] lg:aspect-auto lg:flex-1">
              <Image
                src={f.photo}
                alt={f.name}
                fill
                sizes="(min-width: 1024px) 29vw, 50vw"
                className="object-cover object-bottom"
              />
            </div>
            <a
              href={f.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 flex-col border-t-[6px] border-brand-green p-4 transition-colors hover:bg-gray-800 focus-visible:-outline-offset-4 lg:flex-none lg:p-7"
            >
              <span className="text-[15px] font-semibold text-brand-green lg:text-lg">{t("role")}</span>
              <span className="mt-1 font-ed-display text-[17px] font-bold leading-[1.2] tracking-[-0.02em] lg:text-2xl">{f.name}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[15px] font-medium lg:text-[17px]">
                LinkedIn
                <ArrowUpRight aria-hidden className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Tech Provider status on the WhatsApp Business Platform, plus AI agents.
 * Never say "partner": that is a separate Meta program. Spanish links to the
 * service page; the rest open WhatsApp.
 *
 * Meta requires approval for every use of its logo
 * (https://www.meta.com/brand/resources/meta/my-request/): set this to false
 * to publish without it. Its rules ask for the colour version and for clear
 * space of twice its height on every side, hence the padded black panel.
 */
const SHOW_META_LOGO = true

export async function WhatsAppBand() {
  const t = await getTranslations("home.whatsapp")
  const es = (await getLocale()) === "es"
  const ctaClass = cn(BUTTON, "group shrink-0 justify-self-start bg-ink text-white hover:bg-black lg:col-start-2", SHOW_META_LOGO ? "lg:row-start-2 lg:justify-self-stretch lg:self-start" : "lg:row-start-1 lg:self-center")
  const cta = (
    <>
      {t("cta")}
      <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.25} />
    </>
  )

  return (
    <section id="whatsapp" className={cn("bg-brand-green text-ink [&_:focus-visible]:outline-ink", ANCHOR)}>
      <div className={cn(WRAP, "py-12 lg:py-16")}>
        <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:gap-x-12 lg:gap-y-4">
          {SHOW_META_LOGO && (
            <div className="flex justify-center bg-ink p-[62px] lg:col-start-2 lg:row-start-1 lg:self-end lg:p-20">
              <Image src="/branding/meta.svg" alt="Meta" width={512} height={104} unoptimized className="h-auto w-[150px] lg:w-[190px]" />
            </div>
          )}
          <div className={cn("lg:col-start-1 lg:row-start-1", SHOW_META_LOGO && "lg:row-span-2")}>
            <p className="text-[17px] font-semibold leading-[1.3] lg:text-xl">{t("label")}</p>
            <Title className="mt-3 max-w-[22ch] lg:text-[clamp(1.75rem,3.2vw,3rem)]">{t("title")}</Title>
            <p className="mt-4 max-w-[58ch] text-lg leading-[1.45] lg:text-[22px]">{t("text")}</p>
            <p className="mt-4 max-w-[52ch] text-lg font-semibold leading-[1.4] lg:text-[22px]">{t("agents")}</p>
          </div>
          {es ? (
            <Link href={SERVICE_PATHS.ia} className={ctaClass}>
              {cta}
            </Link>
          ) : (
            <a href={whatsAppUrl(t("waMessage"))} target="_blank" rel="noopener noreferrer" className={ctaClass}>
              {cta}
            </a>
          )}
        </div>
        <p className="mt-7 text-sm leading-[1.4] text-ink/80">{t("legal")}</p>
      </div>
    </section>
  )
}

/** The first one gets the large card: on desktop it takes four cells, so 12 projects fill 5 rows of 3. */
const FEATURED: ProjectKey[] = [
  "gisbert", "losincreibles", "lachola",
  "celitatua", "entrecanes", "smiles",
  "kairo", "hidradock", "newbaby",
  "castro", "mistersandwich", "maxikiosco",
]

export async function ProjectsSlide() {
  const t = await getTranslations("home.proyectos")
  const tPortfolio = await getTranslations("portfolio.items")
  const projects = FEATURED.flatMap((key) => PROJECTS.find((p) => p.key === key) ?? [])

  return (
    <section id="proyectos" className={cn(SLIDE, "bg-gray-100 text-ink")}>
      <div className={cn(WRAP, "flex flex-1 flex-col py-14 lg:pb-10 lg:pt-28")}>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <Title className="max-w-[16ch] lg:text-[clamp(1.75rem,min(3.6vw,6.6svh),3.25rem)]">{t("title")}</Title>
            <p className="mt-4 max-w-[48ch] text-lg leading-[1.45] lg:text-xl">{t("text")}</p>
          </div>
          <p className="flex items-center gap-4 bg-brand-green px-5 py-3 text-lg leading-[1.2]">
            <strong className="font-ed-display text-[40px] font-bold leading-none tracking-[-0.04em] lg:text-[50px]">
              {t("count")}
            </strong>
            <span className="max-w-[10ch]">{t("countLabel")}</span>
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {projects.map((p, i) => {
            const lead = i === 0
            return (
              <li key={p.key} className={cn(lead && "col-span-2 lg:row-span-2", "last:col-span-2 lg:last:col-span-1")}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col border border-[#D0D4D8] bg-white transition-colors hover:border-ink"
                >
                  <span
                    className={cn(
                      "relative block overflow-hidden bg-gray-100",
                      lead ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/10]",
                    )}
                  >
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes={
                        lead
                          ? "(min-width: 1280px) 800px, (min-width: 1024px) 66vw, 100vw"
                          : "(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 50vw"
                      }
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                    />
                  </span>
                  <span
                    className={cn(
                      "flex items-start justify-between gap-2 px-3 py-3 leading-[1.35] lg:px-4",
                      lead ? "text-[17px] lg:px-6 lg:py-5 lg:text-xl" : "text-[15px] lg:text-[17px]",
                    )}
                  >
                    <span>
                      <strong className={cn("block font-semibold", lead && "font-ed-display text-xl font-bold tracking-[-0.02em] lg:text-[28px] lg:leading-[1.25]")}>
                        {tPortfolio(`${p.key}.title`)}
                      </strong>
                      {lead ? tPortfolio(`${p.key}.desc`) : t(`items.${p.key}`)}
                    </span>
                    <ArrowUpRight aria-hidden className="mt-0.5 hidden h-5 w-5 shrink-0 sm:block" strokeWidth={1.75} />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const BACKING = [
  { key: "contrato", Icon: FileCheck },
  { key: "precio", Icon: LockKeyhole },
  { key: "garantia", Icon: ShieldCheck },
  { key: "factura", Icon: ReceiptText },
] as const

export async function WrittenSlide() {
  const t = await getTranslations("home.escrito")
  return (
    <SplitSlide
      id="garantia"
      image="/home/contrato.jpg"
      imageClassName="object-[center_55%] lg:object-[center_40%]"
      className="bg-gray-950 text-white"
    >
      <Title>{t.rich("title", { v: green })}</Title>
      <p className="mt-4 text-lg leading-[1.4] lg:text-[26px]">{t("text")}</p>
      <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:gap-y-11">
        {BACKING.map(({ key, Icon }) => (
          <li key={key} className="flex gap-4 sm:block">
            <Icon aria-hidden className="h-9 w-9 shrink-0 text-brand-green lg:h-12 lg:w-12" strokeWidth={1.6} />
            <div>
              <h3 className="font-ed-display text-lg font-bold leading-[1.2] tracking-[-0.02em] sm:mt-3.5 lg:text-2xl">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-1.5 max-w-[34ch] text-[17px] leading-[1.4] lg:text-xl">{t(`items.${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </SplitSlide>
  )
}

export async function StepsSlide() {
  const t = await getTranslations("home.empezar")
  return (
    <SplitSlide
      id="proceso"
      photo="right"
      image="/home/reunion.jpg"
      imageClassName="object-[60%_center]"
      className="bg-white text-ink"
    >
      <Title>{t("title")}</Title>
      <ol className="mt-9 grid gap-8 lg:mt-14 lg:gap-10">
        {(t.raw("steps") as { title: string; text: string }[]).map((step, i) => (
          <li key={step.title} className="flex items-center gap-4 lg:gap-6">
            <span
              aria-hidden
              className="grid h-14 w-14 shrink-0 place-items-center bg-brand-green font-ed-display text-2xl font-bold lg:h-[76px] lg:w-[76px] lg:text-[34px]"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="font-ed-display text-lg font-bold leading-[1.2] tracking-[-0.02em] lg:text-2xl">{step.title}</h3>
              <p className="mt-1 text-[17px] leading-[1.4] lg:text-xl">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </SplitSlide>
  )
}

/** Same Q&A as the FAQPage JSON-LD, all closed. Native <details>: no JS. */
export async function FaqSlide() {
  const t = await getTranslations("faq")
  return (
    <section id="faq" className={cn("relative bg-gray-100 text-ink", ANCHOR)}>
      <div className={cn(WRAP, "grid gap-8 py-14 lg:grid-cols-[38%_1fr] lg:gap-12 lg:py-28")}>
        <div className="self-start lg:sticky lg:top-28">
          <Title className="lg:text-[clamp(1.75rem,3vw,2.75rem)]">{t("eyebrow")}</Title>
          <p className="mt-5 text-lg leading-[1.45]">
            {t("cta")}{" "}
            <ServicePickerButton className="inline-flex min-h-11 items-center font-semibold underline decoration-brand-green decoration-[3px] underline-offset-[6px]">
              {t("ctaLink")}
            </ServicePickerButton>
          </p>
        </div>
        <div className="border-b border-ink/20">
          {(t.raw("items") as { q: string; a: string }[]).map((f) => (
            <details key={f.q} className="group border-t border-ink/20">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold leading-[1.3] focus-visible:outline-ink lg:text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="max-w-[68ch] pb-6 pr-8 text-[17px] leading-[1.55]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export async function ContactSlide() {
  const t = await getTranslations("home.contacto")
  const tContact = await getTranslations("contact")
  const waUrl = whatsAppUrl(tContact("waGreeting"))
  const bookingFirst = (await getLocale()) === "en"
  const primary = "bg-ink text-white hover:bg-gray-700"
  const secondary = "border-2 border-ink hover:bg-ink hover:text-white"
  const { street, locality, region } = COMPANY.address
  const linkClass = "inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-0"

  return (
    <SplitSlide
      id="contacto"
      image="/home/acuerdo.jpg"
      imageClassName="object-[62%_center]"
      className="bg-brand-green text-ink [&_:focus-visible]:outline-ink"
    >
      <Title>{t("title")}</Title>
      <div className="mt-6 flex items-center gap-10 lg:mt-9">
        {/* Desktop only: whoever reads this on a phone just taps the button. */}
        <div
          role="img"
          aria-label={t("qrAlt")}
          className="hidden w-[min(230px,28svh)] shrink-0 bg-white p-4 lg:block [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: renderSVG(waUrl, { border: 0 }) }}
        />
        <div>
          <p className="hidden text-[26px] font-semibold leading-[1.3] lg:block">{t("scan")}</p>
          <p className="text-lg leading-[1.4] lg:mt-4 lg:text-xl">{t("text")}</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(BUTTON, bookingFirst ? secondary : primary)}
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          {tContact("ctaWhatsApp")}
        </a>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(BUTTON, bookingFirst ? cn(primary, "order-first") : secondary)}
        >
          <CalendarDays aria-hidden className="h-5 w-5 shrink-0" />
          {tContact("ctaBooking")}
        </a>
      </div>
      <address className="mt-8 border-t-2 border-ink pt-4 text-[17px] not-italic leading-[1.5] lg:mt-10 lg:text-xl">
        <span className="flex flex-col font-semibold sm:flex-row sm:flex-wrap sm:gap-x-8">
          <a href={`tel:+${WA_PHONE}`} className={linkClass}>
            +54 9 3329 613035
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
        </span>
        <span className="mt-1 block">
          {street}, {locality}, {region}
        </span>
      </address>
    </SplitSlide>
  )
}

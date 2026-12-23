import About from '@/vendor-forex/src/components/home/About';
import Blog from '@/vendor-forex/src/components/home/Blog';
import EditorialGuides from '@/components/marketing/EditorialGuides';
import Clients from '@/vendor-forex/src/components/home/Clients';
import Contact from '@/vendor-forex/src/components/home/Contact';
import CTA from '@/vendor-forex/src/components/home/CTA';
import Feature from '@/vendor-forex/src/components/home/Feature';
import Hero from '@/vendor-forex/src/components/home/Hero';
import Pricing from '@/vendor-forex/src/components/home/Pricing';
import HomepageShowcase from '@/components/marketing-preview/HomepageShowcase';
import PlacementShowcase from '@/components/marketing-preview/PlacementShowcase';
import B2Showcase from '@/components/marketing/showcase/ProductShowcase';
import PremiumHero from '@/components/marketing/PremiumHero';
import Services from '@/vendor-forex/src/components/home/Services';
import Steps from '@/vendor-forex/src/components/home/Steps';
import { getLandingSource } from '@/legacy-content/features/getLandingSource';
import { AppLocale, withLocalePath } from '@/utils/locale';
import { buildAppUrl, marketingReturnTo } from '@/utils/appLinks';
import TrackedLink from '@/components/shared/TrackedLink';
import YouTubeFacade from '@/components/shared/media/YouTubeFacade';
import gradient28Img from '@public/images/ns-img-516.png';
import androidLaunchImg from '@public/images/marketing/android-launch.png';
import Image from 'next/image';
import Link from 'next/link';

type Props = {
  locale: AppLocale;
  placement?: 'a' | 'b' | 'b2' | 'b2-premium';
};

const MOBILE_APP_SECTION_COPY = {
  eyebrow: 'MOBILE APP',
  title: 'Run daily operations from anywhere',
  body:
    'Schedulaa brings scheduling, time tracking, shift changes, approvals, and team updates into one mobile workflow. Managers stay in control and employees can handle day-to-day actions without needing to be at a desk.',
  bullets: [
    'Review time-off requests, shift swaps, and approvals in seconds',
    'Let employees clock in, check schedules, and stay updated on the go',
    'Keep attendance notices, tasks, and team communication in one place',
    'Extend your operations workflow from desktop to mobile with the same Schedulaa system',
  ],
  support: 'Built to support fast-moving service teams across daily operations.',
  primaryCta: 'Book a demo',
  secondaryCta: 'Start free',
};

const LABOR_VISIBILITY_COPY: Record<
  AppLocale,
  {
    badge: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    bullets: string[];
    videoTitle: string;
  }
> = {
  en: {
    badge: 'Shift visibility',
    title: 'Schedule your team, track coverage, and spot staffing pressure before the week gets messy.',
    body:
      'Schedulaa gives service managers one place to track scheduled hours, overtime risk, open coverage, approved time, and staffing pressure without waiting for spreadsheets or end-of-week rollups.',
    primaryCta: 'Book a demo',
    secondaryCta: 'See pricing',
    videoTitle: 'One Platform. One Source of Truth',
    bullets: [
      'Today staffing view: see scheduled hours, open gaps, and service coverage in one place.',
      'Overtime risk: spot employees approaching overtime before it compounds.',
      'Approved time and exceptions: review hours, leave, and changes together.',
      'Daily and weekly visibility for managers, operators, and finance leads.',
      'Keep approved-hour totals available as a back-office handoff for payroll or accounting when needed.',
    ],
  },
  fa: {
    badge: 'ديد هزينه نيروي کار',
    title: 'تيم خود را برنامه‌ريزي کنيد و فشار نيروي کار را قبل از شلوغ شدن هفته ببينيد.',
    body:
      'Schedulaa به مديران خدمات يک نماي واحد مي‌دهد تا ساعات برنامه‌ريزي‌شده، ريسک اضافه‌کاري، شيفت‌هاي خالي و فشار تامين نيرو را بدون انتظار براي فايل‌هاي اکسل يا جمع‌بندي پايان هفته ببينند.',
    primaryCta: 'رزرو دمو',
    secondaryCta: 'مشاهده قيمت',
    videoTitle: 'يک پلتفرم. يک منبع حقيقت',
    bullets: [
      'ديد امروز تيم: ساعات برنامه‌ريزي‌شده، شيفت‌هاي خالي و پوشش خدمات را يکجا ببينيد.',
      'ريسك اضافه‌کاري: کارکناني را که به اضافه‌کاري نزديک مي‌شوند زودتر شناسايي کنيد.',
      'ساعات تاييدشده و استثناها: ساعات، مرخصي و تغييرات را در يک نما مرور کنيد.',
      'ديد روزانه و هفتگي نيروي کار براي مديران، اپراتورها و حسابداران.',
      'فايل‌هاي پراکنده و جمع‌بندي دستي را با يک نماي عملياتي جايگزين کنيد.',
    ],
  },
  ru: {
    badge: 'Видимость затрат на труд',
    title: 'Планируйте команду и заранее замечайте нагрузку на расписание до того, как неделя станет хаотичной.',
    body:
      'Schedulaa дает менеджерам сервисных компаний единое место для контроля запланированных часов, риска переработок, открытых смен и нагрузки на персонал без таблиц и ручных сводок в конце недели.',
    primaryCta: 'Записаться на демо',
    secondaryCta: 'Смотреть цены',
    videoTitle: 'Одна платформа. Один источник правды',
    bullets: [
      'Картина по команде сегодня: запланированные часы, открытые окна и покрытие услуг в одном месте.',
      'Риск переработок: замечайте сотрудников, приближающихся к overtime, заранее.',
      'Подтвержденные часы и исключения: проверяйте часы, отпуска и изменения в одном месте.',
      'Ежедневная и недельная видимость трудозатрат для менеджеров, операторов и бухгалтеров.',
      'Замените разрозненные таблицы и ручные сводки одной операционной панелью.',
    ],
  },
  zh: {
    badge: '人工成本可视化',
    title: '安排团队班次，并在一周变得混乱前看到排班压力。',
    body:
      'Schedulaa 为服务团队管理者提供一个统一视图，用来跟踪排班时数、加班风险、空缺班次和人员压力，无需再等待表格或周末汇总。',
    primaryCta: '预约演示',
    secondaryCta: '查看价格',
    videoTitle: '一个平台。一个真实来源',
    bullets: [
      '今日团队视图：在一个地方查看排班时数、空缺和服务覆盖。',
      '加班风险：提前识别接近加班阈值的员工。',
      '已批准工时与例外：在一个界面查看工时、休假和变更。',
      '为经理、运营人员和会计提供每日与每周人工可视化。',
      '用一个运营视图替代零散表格和人工汇总。',
    ],
  },
  es: {
    badge: 'Visibilidad del costo laboral',
    title: 'Programa a tu equipo y detecta la presion operativa antes de que la semana se complique.',
    body:
      'Schedulaa ofrece a los managers de servicio un solo lugar para seguir horas programadas, riesgo de horas extra, huecos de cobertura y presion de dotacion sin esperar hojas de calculo o cierres semanales.',
    primaryCta: 'Reservar demo',
    secondaryCta: 'Ver precios',
    videoTitle: 'Una plataforma. Una sola fuente de verdad',
    bullets: [
      'Costo laboral de hoy: conoce el costo del personal antes del dia de nomina.',
      'Riesgo de horas extra: detecta empleados que se acercan al overtime antes de que crezca.',
      'Horas listas para nomina: revisa horas aprobadas, ausencias y excepciones en un solo lugar.',
      'Visibilidad diaria y semanal del costo laboral para managers, operaciones y contabilidad.',
      'Sustituye hojas dispersas y cierres manuales por una sola vista operativa.',
    ],
  },
  fr: {
    badge: 'Visibilite du cout du travail',
    title: "Planifiez votre equipe et voyez la pression sur le planning avant que la semaine ne se complique.",
    body:
      "Schedulaa donne aux responsables de service un seul espace pour suivre les heures planifiees, le risque d'heures supplementaires, les trous de couverture et la pression de staffing sans attendre des feuilles de calcul ni des bilans de fin de semaine.",
    primaryCta: 'Reserver une demo',
    secondaryCta: 'Voir les tarifs',
    videoTitle: 'Une plateforme. Une seule source de verite',
    bullets: [
      "Cout du travail du jour : voyez le cout du personnel avant le jour de paie.",
      "Risque d'heures supplementaires : reperez les employes proches du seuil avant que cela ne s'accumule.",
      "Heures pretes pour la paie : verifiez heures approuvees, conges et exceptions au meme endroit.",
      'Visibilite quotidienne et hebdomadaire des couts de main-d oeuvre pour managers, operations et comptabilite.',
      'Remplacez les tableurs disperses et les consolidations manuelles par une seule vue operationnelle.',
    ],
  },
  de: {
    badge: 'Transparenz der Personalkosten',
    title: 'Plane dein Team und erkenne Personaldruck, bevor die Woche unruhig wird.',
    body:
      'Schedulaa gibt Service-Managern einen zentralen Ort, um geplante Stunden, Ueberstundenrisiko, offene Abdeckung und Staffing-Druck ohne Tabellen oder Wochenend-Rollups zu verfolgen.',
    primaryCta: 'Demo buchen',
    secondaryCta: 'Preise ansehen',
    videoTitle: 'Eine Plattform. Eine Quelle der Wahrheit',
    bullets: [
      'Heutige Personalkosten: erkenne Personalkosten vor dem Payroll-Tag.',
      'Ueberstundenrisiko: erkenne Mitarbeiter, die sich dem Ueberstundenlimit naehern, fruehzeitig.',
      'Payroll-fertige Stunden: pruefe freigegebene Stunden, Abwesenheiten und Ausnahmen an einem Ort.',
      'Taegliche und woechentliche Transparenz fuer Manager, Operations und Buchhaltung.',
      'Ersetze verstreute Tabellen und manuelle Summen durch eine operative Gesamtansicht.',
    ],
  },
  ar: {
    badge: 'وضوح تكلفة العمالة',
    title: 'جدول فريقك واعرف ضغط الجدولة قبل أن يصبح الاسبوع فوضويا.',
    body:
      'يوفر Schedulaa لمديري الخدمات مكانا واحدا لمتابعة الساعات المجدولة ومخاطر العمل الاضافي والفجوات في التغطية وضغط التوظيف دون انتظار الجداول او تجميعات نهاية الاسبوع.',
    primaryCta: 'احجز عرضا',
    secondaryCta: 'عرض الاسعار',
    videoTitle: 'منصة واحدة. مصدر حقيقة واحد',
    bullets: [
      'تكلفة العمالة اليوم: اعرف شكل تكلفة التوظيف قبل يوم الرواتب.',
      'مخاطر العمل الاضافي: راقب الموظفين الذين يقتربون من حد العمل الاضافي قبل تفاقمه.',
      'الساعات الجاهزة للرواتب: راجع الساعات المعتمدة والاجازات والاستثناءات في مكان واحد.',
      'رؤية يومية واسبوعية لتكلفة العمالة للمديرين والمشغلين والمحاسبين.',
      'استبدل الجداول المبعثرة والتجميع اليدوي برؤية تشغيلية واحدة.',
    ],
  },
  pt: {
    badge: 'Visibilidade do custo de trabalho',
    title: 'Planeje sua equipe e veja a pressao operacional antes que a semana fique caotica.',
    body:
      'A Schedulaa da aos gestores de servicos um unico lugar para acompanhar horas programadas, risco de horas extras, lacunas de cobertura e pressao de equipe sem depender de planilhas ou fechamentos manuais.',
    primaryCta: 'Agendar demo',
    secondaryCta: 'Ver precos',
    videoTitle: 'Uma plataforma. Uma unica fonte de verdade',
    bullets: [
      'Custo de trabalho hoje: veja como esta o custo da equipe antes do dia da folha.',
      'Risco de horas extras: identifique funcionarios se aproximando do overtime antes que cresca.',
      'Horas prontas para folha: revise horas aprovadas, licencas e excecoes em um lugar.',
      'Visibilidade diaria e semanal do custo de trabalho para gestores, operacoes e financeiro.',
      'Substitua planilhas dispersas e consolidacoes manuais por uma unica visao operacional.',
    ],
  },
};

// Forex skin homepage composition in vendor section order.
export default function HomePreviewLayout({ locale, placement }: Props) {
  const isB2 = placement === 'b2' || placement === 'b2-premium';
  const source = getLandingSource(locale, 'home');
  const laborCopy = LABOR_VISIBILITY_COPY[locale] || LABOR_VISIBILITY_COPY.en;
  const youtubeEmbedSrc =
    process.env.NEXT_PUBLIC_DEMO_YOUTUBE_EMBED || 'https://www.youtube.com/embed/y7kygIhnZm8';
  const bookDemoHref =
    process.env.NEXT_PUBLIC_BOOK_DEMO_URL ||
    'https://app.schedulaa.com/sale/meet/uzmTuuGPNNepce0r2vcx8WB4w3sJ2LA32Aqh7XIw9F8';
  const returnTo = marketingReturnTo(locale, '/');
  return (
    <main>
      {placement === 'b2-premium' ? <PremiumHero locale={locale} /> : placement === 'b' || isB2 ? (
        <div className={`placement-unified ${isB2 ? 'b2-unified' : ''}`}>
          <div className="placement-hero">
            <h1>Bring your business online.<br /><span className={isB2 ? 'b2-gradient-text' : undefined}>Run it with AI.</span></h1>
            <p>Build your website, take bookings, sell products, get paid and manage your team — all in one place.</p>
            <div className="placement-hero-actions">
              <TrackedLink href={buildAppUrl('/register', { returnTo })} className="btn btn-secondary-v2 btn-md" eventName="Lead" eventParams={{ content_name: 'Homepage Start Free', page_path: '/' }} analyticsCta={{ name: 'start_free', pagePath: '/', placement: 'hero' }}>{isB2 ? 'Start Free' : 'Start free'}</TrackedLink>
              <TrackedLink href={bookDemoHref} className="btn btn-white btn-md" eventName="Lead" eventParams={{ content_name: 'Homepage Book Demo', page_path: '/' }} analyticsCta={{ name: 'book_demo', pagePath: '/', placement: 'hero' }}>{isB2 ? 'Book a Demo' : 'Book a demo'}</TrackedLink>
            </div>
          </div>
          {isB2 ? <B2Showcase compact /> : <PlacementShowcase compact />}
        </div>
      ) : <Hero source={source} locale={locale} previewCopy />}
      {placement === 'a' && <PlacementShowcase />}
      {placement ? <div className={`placement-integrations ${isB2 ? 'b2-integrations' : ''}`}>{isB2 && <p className="b2-integrations-title">Works with the tools you already use.</p>}<Clients locale={locale} /></div> : <Clients locale={locale} />}
      <section className="py-12 md:py-16">
        <div className="main-container">
          <article className="overflow-hidden rounded-[28px] border border-stroke-2 bg-white shadow-[0_20px_65px_rgba(15,23,42,0.08)] dark:border-stroke-7 dark:bg-background-8">
            <div className="grid items-center gap-8 p-6 md:p-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:p-10">
              <div className="space-y-5">
                <span className="badge badge-cyan">{MOBILE_APP_SECTION_COPY.eyebrow}</span>
                <div className="space-y-4">
                  <h2 className="max-w-[560px] text-heading-4 text-secondary md:text-heading-3 dark:text-white">
                    {MOBILE_APP_SECTION_COPY.title}
                  </h2>
                  <p className="max-w-[620px] text-[15px] leading-7 text-secondary/75 dark:text-accent/70">
                    {MOBILE_APP_SECTION_COPY.body}
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {MOBILE_APP_SECTION_COPY.bullets.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-stroke-2 bg-background-12/55 px-4 py-3 dark:border-stroke-7 dark:bg-background-7/55"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-white">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-6 text-secondary/82 dark:text-accent/82">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium text-secondary/60 dark:text-accent/60">
                  {MOBILE_APP_SECTION_COPY.support}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <TrackedLink
                    href={bookDemoHref}
                    className="btn btn-secondary-v2 btn-md min-w-[170px]"
                    eventName="Lead"
                    eventParams={{
                      content_name: 'Homepage Mobile App Book Demo',
                      page_path: '/',
                    }}
                    analyticsCta={{ name: 'book_demo', pagePath: '/', placement: 'mobile_app_section' }}
                  >
                    {MOBILE_APP_SECTION_COPY.primaryCta}
                  </TrackedLink>
                  <TrackedLink
                    href={buildAppUrl('/register', { returnTo })}
                    className="btn btn-white btn-md min-w-[170px] dark:btn-transparent"
                    eventName="Lead"
                    eventParams={{
                      content_name: 'Homepage Mobile App Start Free',
                      page_path: '/',
                    }}
                    analyticsCta={{ name: 'start_free', pagePath: '/', placement: 'mobile_app_section' }}
                  >
                    {MOBILE_APP_SECTION_COPY.secondaryCta}
                  </TrackedLink>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[560px]">
                <div className="absolute inset-x-[8%] -top-8 h-24 rounded-full bg-secondary/12 blur-3xl dark:bg-primary/20" />
                <div className="absolute -bottom-10 left-1/2 h-24 w-[72%] -translate-x-1/2 rounded-full bg-[#1f7ae0]/12 blur-3xl dark:bg-[#1f7ae0]/20" />
                <div className="relative overflow-hidden rounded-[28px] border border-stroke-2 bg-gradient-to-br from-[#f8fbff] via-white to-[#eef5ff] p-4 shadow-[0_26px_65px_rgba(30,64,175,0.12)] dark:border-stroke-7 dark:from-background-7 dark:via-background-8 dark:to-background-7 md:p-5">
                  <div className="rounded-[22px] border border-white/70 bg-white/90 p-3 shadow-inner dark:border-white/5 dark:bg-background-8/95">
                    <Image
                      src={androidLaunchImg}
                      alt="Schedulaa Android mobile app interface preview"
                      className="h-auto w-full rounded-[18px] object-contain"
                      priority={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="py-12 md:py-16">
        <div className="main-container">
          <article className="group relative overflow-hidden rounded-[28px] bg-secondary p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)] md:p-8 lg:p-10">
            <figure className="pointer-events-none absolute inset-0 -right-[38%] -bottom-[62%] z-0 opacity-100">
              <Image src={gradient28Img} alt="labor-cost-glow" className="h-full w-full object-cover opacity-80" />
            </figure>
            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
              <div className="space-y-5 rounded-3xl bg-black/16 p-4 backdrop-blur-[1px] md:p-5">
                <span className="badge badge-yellow-v2 !bg-[#d7efb2] !text-secondary">{laborCopy.badge}</span>
                <h2 className="max-w-[560px] text-heading-4 text-white md:text-heading-3">
                  {laborCopy.title}
                </h2>
                <p className="max-w-[620px] text-[15px] leading-7 text-white/82">
                  {laborCopy.body}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <TrackedLink
                    href={bookDemoHref}
                    className="btn btn-white btn-md min-w-[170px] !border-0"
                    eventName="Lead"
                    eventParams={{
                      content_name: 'Homepage Proof Book Demo',
                      page_path: '/',
                    }}
                    analyticsCta={{ name: 'book_demo', pagePath: '/', placement: 'proof_section' }}
                  >
                    {laborCopy.primaryCta}
                  </TrackedLink>
                  <TrackedLink
                    href={withLocalePath('/pricing', locale)}
                    className="btn btn-transparent btn-md min-w-[170px] !border-white/25 !text-white hover:!bg-white hover:!text-secondary"
                  >
                    {laborCopy.secondaryCta}
                  </TrackedLink>
                </div>
              </div>
              <div className="grid gap-3 lg:pt-1">
                {laborCopy.bullets.map((item, index) => (
                  <div
                    key={item}
                    className="group/item relative overflow-hidden rounded-2xl border border-white/12 bg-black/18 px-4 py-3 text-white shadow-[0_10px_24px_rgba(3,8,20,0.12)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/22 hover:bg-white/[0.08] hover:shadow-[0_18px_42px_rgba(8,20,45,0.2)]"
                  >
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-[#7fe36c] via-[#79d1ff] to-transparent opacity-0 transition-opacity duration-300 group-hover/item:opacity-100" />
                    <span className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#4cc2ff]/14 via-[#8df5c5]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover/item:opacity-100" />
                    <div className="relative flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3f6a5e] text-[11px] text-white transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-[#7bbd77] group-hover/item:shadow-[0_0_0_6px_rgba(127,227,108,0.10)]">
                        {index + 1}
                      </span>
                      <p className="flex-1 text-sm leading-6 text-white/90 transition-colors duration-300 group-hover/item:text-white md:text-[15px]">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
      <Steps locale={locale} />
      <section className="py-12 md:py-16">
        <div className="main-container">
          <article className="rounded-3xl border border-stroke-2 bg-white p-6 dark:border-stroke-7 dark:bg-background-8">
            <div className="space-y-3">
              <h2 className="text-heading-4 md:text-heading-3">{laborCopy.videoTitle}</h2>
              <div className="relative w-full overflow-hidden rounded-2xl border border-stroke-2 pb-[56.25%] dark:border-stroke-7">
                <YouTubeFacade
                  className="absolute top-0 left-0 h-full w-full"
                  embedUrl={youtubeEmbedSrc}
                  title="Schedulaa platform walkthrough"
                />
              </div>
            </div>
          </article>
        </div>
      </section>
      <Feature source={source} locale={locale} />
      <About locale={locale} />
      <Services locale={locale} />
      <section className="py-14 md:py-20">
        <div className="main-container">
          <div className="mx-auto max-w-[780px] text-center">
            <span className="badge badge-cyan">Website + booking workflows</span>
            <h2 className="mt-4">Start with the customer journey your business needs</h2>
            <p className="mt-3 text-secondary/75 dark:text-accent/75">
              Explore focused examples that connect a branded website, online appointments, and supported payment workflows.
            </p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-stroke-2 bg-white p-6 dark:border-stroke-7 dark:bg-background-8">
              <h3 className="text-heading-5">Beauty salon booking software</h3>
              <p className="mt-3 text-sm leading-6 text-secondary/75 dark:text-accent/75">
                Publish services, provider availability, and online appointments with configured payment options.
              </p>
              <Link href="/en/booking/salon" className="mt-5 inline-flex font-semibold text-primary-500 underline">
                Explore beauty salon booking
              </Link>
            </article>
            <article className="rounded-2xl border border-stroke-2 bg-white p-6 dark:border-stroke-7 dark:bg-background-8">
              <h3 className="text-heading-5">Tutoring website and scheduling</h3>
              <p className="mt-3 text-sm leading-6 text-secondary/75 dark:text-accent/75">
                Coordinate private lessons, recurring classes, instructor availability, and packages.
              </p>
              <Link href="/en/booking/tutor" className="mt-5 inline-flex font-semibold text-primary-500 underline">
                Explore tutor booking
              </Link>
            </article>
            <article className="rounded-2xl border border-stroke-2 bg-white p-6 dark:border-stroke-7 dark:bg-background-8">
              <h3 className="text-heading-5">Your own branded service website</h3>
              <p className="mt-3 text-sm leading-6 text-secondary/75 dark:text-accent/75">
                Publish pages for services and products while keeping booking and customer workflows connected.
              </p>
              <Link href="/en/website-builder" className="mt-5 inline-flex font-semibold text-primary-500 underline">
                Explore the website builder
              </Link>
            </article>
          </div>
        </div>
      </section>
      <Pricing locale={locale} />
      {!placement && <HomepageShowcase />}
      {locale === 'en' ? <EditorialGuides /> : <Blog source={source} locale={locale} />}
      <Contact locale={locale} />
      <CTA source={source} locale={locale} />
    </main>
  );
}

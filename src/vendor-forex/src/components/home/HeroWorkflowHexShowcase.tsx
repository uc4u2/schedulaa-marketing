'use client';

import bookingImg from '@public/images/marketing/hero/module-3-booking.png';
import hvacInvoiceImg from '@public/images/marketing/hvac-hero-2.png';
import hvacWorkflowImg from '@public/images/marketing/hvac-hero-one-safe.png';
import schedulingImg from '@public/images/marketing/hero/module-2-schedule.png';
import timeTrackingImg from '@public/images/marketing/hero/module-3-mobile.png';
import Image, { StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';
import { AppLocale } from '@/utils/locale';

type WorkflowNode = {
  id: string;
  label: string;
  image: StaticImageData;
  alt: string;
  imageClassName?: string;
};

const workflowNodesEn: WorkflowNode[] = [
  {
    id: 'website-builder',
    label: 'Service Workflow',
    image: hvacWorkflowImg,
    alt: 'Connected service workflow from request to payment',
    imageClassName: 'object-contain object-center p-2 sm:p-3',
  },
  {
    id: 'scheduling',
    label: 'Scheduling',
    image: schedulingImg,
    alt: 'Scheduling workflow preview',
    imageClassName: 'object-contain object-center scale-[1.0] p-3',
  },
  {
    id: 'booking',
    label: 'Booking',
    image: bookingImg,
    alt: 'Booking workflow preview',
    imageClassName: 'object-contain object-center -translate-x-[2.5%] scale-[1.04] p-2 sm:translate-x-0',
  },
  {
    id: 'invoices',
    label: 'Invoices',
    image: hvacInvoiceImg,
    alt: 'Invoice and payments preview',
    imageClassName: 'object-contain object-center p-2 sm:p-3',
  },
  {
    id: 'availability',
    label: 'Availability',
    image: timeTrackingImg,
    alt: 'Staff availability preview',
    imageClassName: 'object-contain object-center scale-[1.08] p-2',
  },
];

const mapNodesByLocale = (locale: AppLocale): WorkflowNode[] => {
  const labelsByLocale: Record<string, Record<string, { label: string; alt: string }>> = {
    fa: {
      booking: { label: 'رزرو', alt: 'پیش‌نمایش فرآیند رزرو' },
      scheduling: { label: 'زمان‌بندی', alt: 'پیش‌نمایش فرآیند زمان‌بندی' },
      'website-builder': { label: 'وب‌سایت', alt: 'پیش‌نمایش سازنده وب‌سایت' },
      invoices: { label: 'صورتحساب', alt: 'پیش‌نمایش صورتحساب و پرداخت' },
      availability: { label: 'ظرفیت', alt: 'پیش‌نمایش ظرفیت کارکنان' },
    },
    ru: {
      booking: { label: 'Бронирование', alt: 'Предпросмотр процесса бронирования' },
      scheduling: { label: 'Планирование', alt: 'Предпросмотр процесса планирования' },
      'website-builder': { label: 'Сайты', alt: 'Предпросмотр конструктора сайтов' },
      invoices: { label: 'Счета', alt: 'Предпросмотр счетов и оплат' },
      availability: { label: 'Доступность', alt: 'Предпросмотр доступности команды' },
    },
    zh: {
      booking: { label: '预约', alt: '预约流程预览' },
      scheduling: { label: '排班', alt: '排班流程预览' },
      'website-builder': { label: '网站', alt: '网站构建器预览' },
      invoices: { label: '发票', alt: '发票与支付预览' },
      availability: { label: '排班可用性', alt: '员工可用性预览' },
    },
    es: {
      booking: { label: 'Reservas', alt: 'Vista previa del flujo de reservas' },
      scheduling: { label: 'Planificacion', alt: 'Vista previa del flujo de planificacion' },
      'website-builder': { label: 'Sitios web', alt: 'Vista previa del creador de sitios' },
      invoices: { label: 'Facturas', alt: 'Vista previa de facturas y pagos' },
      availability: { label: 'Disponibilidad', alt: 'Vista previa de disponibilidad del equipo' },
    },
    fr: {
      booking: { label: 'Reservation', alt: 'Apercu du flux de reservation' },
      scheduling: { label: 'Planification', alt: 'Apercu du flux de planification' },
      'website-builder': { label: 'Sites web', alt: 'Apercu du createur de site' },
      invoices: { label: 'Factures', alt: 'Apercu des factures et paiements' },
      availability: { label: 'Disponibilite', alt: 'Apercu de la disponibilite de l equipe' },
    },
    de: {
      booking: { label: 'Buchung', alt: 'Vorschau des Buchungsablaufs' },
      scheduling: { label: 'Planung', alt: 'Vorschau des Planungsablaufs' },
      'website-builder': { label: 'Website Builder', alt: 'Vorschau des Website-Builders' },
      invoices: { label: 'Rechnungen', alt: 'Vorschau von Rechnungen und Zahlungen' },
      availability: { label: 'Verfugbarkeit', alt: 'Vorschau der Team-Verfugbarkeit' },
    },
    ar: {
      booking: { label: 'الحجوزات', alt: 'معاينة سير الحجوزات' },
      scheduling: { label: 'الجدولة', alt: 'معاينة سير الجدولة' },
      'website-builder': { label: 'الموقع', alt: 'معاينة منشئ الموقع' },
      invoices: { label: 'الفواتير', alt: 'معاينة الفواتير والمدفوعات' },
      availability: { label: 'التوفر', alt: 'معاينة توفر الفريق' },
    },
    pt: {
      booking: { label: 'Reservas', alt: 'Previa do fluxo de reservas' },
      scheduling: { label: 'Agendamento', alt: 'Previa do fluxo de agendamento' },
      'website-builder': { label: 'Site', alt: 'Previa do construtor de sites' },
      invoices: { label: 'Faturas', alt: 'Previa de faturas e pagamentos' },
      availability: { label: 'Disponibilidade', alt: 'Previa da disponibilidade da equipe' },
    },
  };
  const labels = labelsByLocale[locale] || {};
  return workflowNodesEn.map((node) => ({ ...node, ...(labels[node.id] || {}) }));
};

const HeroWorkflowHexShowcase = ({ locale = 'en', accurateLabels = false }: { locale?: AppLocale; accurateLabels?: boolean }) => {
  const workflowNodes = mapNodesByLocale(locale).map(node => !accurateLabels ? node : node.id === 'website-builder' ? { ...node, id: 'service-workflow' } : node.id === 'availability' ? { ...node, id: 'time-tracking', label: 'Time tracking', alt: 'Mobile time tracking preview' } : node);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % workflowNodes.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [isPaused, workflowNodes.length]);

  return (
    <div className="mt-3 sm:mt-4 lg:mt-2" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="relative mx-auto max-w-[94vw] sm:max-w-[680px] lg:max-w-[760px] xl:max-w-[920px]" style={{ transform: 'perspective(1400px) rotateX(1.2deg)' }}>
        <div className="relative overflow-hidden rounded-[15px] border border-white/10 bg-[#09121f]/58 shadow-[0_18px_44px_rgba(0,0,0,0.28)] backdrop-blur-md before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-white/14">
          <div className="relative overflow-hidden border-b border-white/8 bg-[#0a1220]/62 px-3 py-2 sm:px-4 sm:py-2.5 md:px-5">
            <div className="no-scrollbar flex min-w-full items-center justify-start gap-2 overflow-x-auto px-1 snap-x snap-mandatory sm:gap-2.5 xl:justify-between xl:overflow-visible xl:px-0">
              {workflowNodes.map((node, index) => {
                const isActive = index === activeIndex;
                return (
                  <div key={node.id} className="flex snap-start items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`group relative flex min-w-[108px] shrink-0 items-center gap-1.5 rounded-[9px] border px-2.5 py-1.5 text-left transition-all duration-300 sm:min-w-[112px] sm:gap-2 sm:py-2 lg:min-w-[124px] ${
                        isActive
                          ? 'border-cyan-200/30 bg-white/[0.05] shadow-[0_4px_12px_rgba(60,186,255,0.08)]'
                          : 'border-white/8 bg-white/[0.02] opacity-90 hover:border-white/18 hover:bg-white/[0.035] hover:opacity-100'
                      }`}
                      aria-pressed={isActive}
                      aria-label={node.label}
                    >
                      <span className={`inline-flex size-2 rounded-full ${isActive ? 'bg-cyan-200 shadow-[0_0_8px_rgba(125,211,252,0.55)]' : 'bg-white/34'}`} />
                      <span className="grid min-w-0 gap-0.5">
                        <span className={`whitespace-nowrap text-[9px] tracking-[0.12em] uppercase sm:text-[10px] ${isActive ? 'text-cyan-100/80' : 'text-white/42'}`}>
                          Module {index + 1}
                        </span>
                        <span
                          className={`whitespace-nowrap text-[12px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[13px] ${
                            isActive ? 'hero-text-gradient hero-text-color-2 inline-block' : 'text-white/85'
                          }`}
                        >
                          {node.label}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.985)_0%,rgba(248,251,255,0.995)_58%,rgba(237,244,255,0.98)_100%)]">
            <div className="relative aspect-[16/10.6] w-full overflow-hidden sm:aspect-[16/9.8] lg:aspect-[16/9.1] xl:aspect-[16/9.25]">
              {workflowNodes.map((node, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={node.id}
                    className="absolute inset-0 flex items-center justify-center p-2 transition-all duration-700 ease-in-out sm:p-3"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'scale(1.002) translateY(0)' : 'scale(0.998) translateY(3px)',
                      zIndex: isActive ? 2 : 1,
                    }}>
                    <Image
                      src={node.image}
                      alt={node.alt}
                      className={`h-full w-full ${node.imageClassName || 'object-contain object-center'}`}
                      priority={index === 0}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroWorkflowHexShowcase;

import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PROCEDURES,
  Procedure,
  SHOWCASE_STRIP,
  buildWhatsAppUrl,
} from '../data/brand';
import { ArchDivider, ResilientImage } from './EditorialPrimitives';

interface ProceduresSectionProps {
  onQuickBookProcedure: (procedureName: string) => void;
}

const CARD_THEMES = [
  {
    surface: 'bg-[#E8DDD0]',
    gradient: 'from-[#E8DDD0] via-[#E8DDD0]/92 to-[#E8DDD0]/15',
    title: 'text-[#1F1B18]',
    body: 'text-[#4B433C]',
    meta: 'text-[#7A613A]',
    button:
      'bg-[#2D2A28] text-white hover:bg-[#191716]',
    detailLink: 'text-[#4B433C] hover:text-[#1F1B18]',
  },
  {
    surface: 'bg-[#F0ECE4]',
    gradient: 'from-[#F0ECE4] via-[#F0ECE4]/92 to-[#F0ECE4]/15',
    title: 'text-[#1F1B18]',
    body: 'text-[#4F4A44]',
    meta: 'text-[#8F6F3D]',
    button:
      'bg-[#2D2A28] text-white hover:bg-[#191716]',
    detailLink: 'text-[#4F4A44] hover:text-[#1F1B18]',
  },
  {
    surface: 'bg-[#191716]',
    gradient: 'from-[#191716] via-[#191716]/92 to-[#191716]/15',
    title: 'text-white',
    body: 'text-white/80',
    meta: 'text-[#DFC89F]',
    button:
      'bg-[#C5A46D] text-[#191716] shadow-[0_8px_24px_rgba(197,164,109,0.42)] hover:bg-[#D5B784]',
    detailLink: 'text-white/75 hover:text-[#DFC89F]',
  },
] as const;

export const ProceduresSection: React.FC<ProceduresSectionProps> = ({
  onQuickBookProcedure,
}) => {
  // Two pages of 3 poster cards (covering all 6 procedures cleanly, matching Screenshot 5)
  const [page, setPage] = useState<0 | 1>(0);
  const [selectedDetail, setSelectedDetail] = useState<Procedure | null>(null);

  const visibleCards = PROCEDURES.slice(page * 3, page * 3 + 3);

  const handleStripClick = (targetProcedureId: string) => {
    const idx = PROCEDURES.findIndex((p) => p.id === targetProcedureId);
    if (idx >= 0) {
      setPage(idx < 3 ? 0 : 1);
      setSelectedDetail(PROCEDURES[idx]);
    }
    const section = document.getElementById('procedimentos');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Screenshot 3: Edge-to-edge 4-column visual strip with alternating color / editorial B&W */}
      <section id="especialidades" className="bg-[#191716]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {SHOWCASE_STRIP.map((item, index) => {
              const isMonochrome = index % 2 === 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStripClick(item.targetProcedureId)}
                  className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#191716] text-center focus-visible:z-10 lg:aspect-[1/1.05]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.label}
                    className="h-full w-full"
                    imgClassName={`h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                      isMonochrome ? 'grayscale contrast-110' : ''
                    }`}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-3 pb-4 sm:px-4 sm:pb-6">
                    <span className="font-display block text-[15px] font-bold leading-tight tracking-[-0.01em] text-white sm:text-[20px] lg:text-[22px]">
                      {item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screenshot 5: Centered 3-Card Vertical Editorial Carousel on Pure White (zero text over faces) */}
      <section id="procedimentos" className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[640px] text-center">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#231F1D]">
              Procedimentos
            </h2>
            <ArchDivider tone="dark" align="center" className="mt-4 mb-5" />
            <p className="text-[14px] leading-[1.7] text-[#78716C]">
              Técnicas exclusivas e personalizadas para valorizar sua expressão natural com
              precisão, leveza e elegância.
            </p>
          </div>

          {/* 3-Card Editorial Grid — text on the left, clean unobstructed portrait on the right (Print 5) */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-3">
            {visibleCards.map((proc, index) => {
              const theme = CARD_THEMES[index % CARD_THEMES.length];
              const whatsappHref = buildWhatsAppUrl(proc.whatsappText);

              const edgeFadeClass =
                index % 3 === 0
                  ? 'from-[#E8DDD0]'
                  : index % 3 === 1
                    ? 'from-[#F0ECE4]'
                    : 'from-[#191716]';

              return (
                <article
                  key={proc.id}
                  className={`group grid min-h-[290px] grid-cols-[1.12fr_0.88fr] overflow-hidden sm:min-h-[340px] lg:min-h-[430px] lg:grid-cols-[1.15fr_0.85fr] ${theme.surface}`}
                >
                  {/* Left side: solid luxury surface with crisp text & CTA (zero overlap with face) */}
                  <div className="relative z-10 flex flex-col justify-between p-5 sm:p-7 lg:p-6">
                    <div>
                      <p className={`text-[11px] font-medium tabular-nums ${theme.meta}`}>
                        {proc.index} · {proc.duration}
                      </p>

                      <h3
                        className={`font-display mt-2 text-[20px] font-bold leading-[1.14] tracking-[-0.01em] sm:text-[24px] lg:text-[22px] ${theme.title}`}
                      >
                        {proc.name}
                      </h3>

                      <p
                        className={`mt-2.5 text-[12.5px] leading-[1.6] sm:text-[13.5px] lg:text-[13px] ${theme.body}`}
                      >
                        {proc.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col items-start gap-2.5">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[40px] items-center justify-center rounded-full px-5 py-2 text-[10.5px] font-semibold tracking-[0.07em] uppercase transition-all duration-200 whitespace-nowrap sm:px-6 ${theme.button}`}
                      >
                        Agendar agora
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedDetail(proc)}
                        className={`cursor-pointer text-left text-[11.5px] font-medium underline underline-offset-4 transition-colors duration-200 ${theme.detailLink}`}
                      >
                        Ver benefícios e detalhes
                      </button>
                    </div>
                  </div>

                  {/* Right side: crisp unobstructed beauty portrait with gentle left-edge blend */}
                  <div className="relative h-full w-full overflow-hidden">
                    <ResilientImage
                      src={proc.image}
                      alt={proc.imageAlt}
                      fallbackTitle={proc.name}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className={`pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r ${edgeFadeClass} to-transparent`}
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive pagination dots & controls echoing Screenshot 5 */}
          <div className="mt-9 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => setPage((prev) => (prev === 0 ? 1 : 0))}
              aria-label="Ver procedimentos anteriores"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E7E3DC] text-[#57534E] transition-colors hover:border-[#C5A46D] hover:text-[#231F1D]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Páginas de procedimentos">
              {[0, 1].map((dotIndex) => {
                const isActive = page === dotIndex;
                return (
                  <button
                    key={dotIndex}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={
                      dotIndex === 0
                        ? 'Página 1: Design, Henna e Brow Lamination'
                        : 'Página 2: Micropigmentação e Epilação Egípcia'
                    }
                    onClick={() => setPage(dotIndex as 0 | 1)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                      isActive ? 'w-7 bg-[#231F1D]' : 'w-2.5 bg-[#D6D3CD] hover:bg-[#A8A29E]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPage((prev) => (prev === 0 ? 1 : 0))}
              aria-label="Ver próximos procedimentos"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E7E3DC] text-[#57534E] transition-colors hover:border-[#C5A46D] hover:text-[#231F1D]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Procedure Detail Modal (opens only on user click — preserves complete briefing details) */}
      {selectedDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="procedure-detail-title"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDetail(null)}
              aria-label="Fechar detalhes do procedimento"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1D] shadow-sm transition-colors hover:bg-[#F5F4F2]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="min-h-[260px] md:col-span-5">
                <ResilientImage
                  src={selectedDetail.image}
                  alt={selectedDetail.imageAlt}
                  fallbackTitle={selectedDetail.name}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-9 md:col-span-7">
                <p className="text-[12px] font-medium text-[#A6844E]">
                  <span>{selectedDetail.category}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span className="tabular-nums">{selectedDetail.duration}</span>
                </p>

                <h3
                  id="procedure-detail-title"
                  className="font-display mt-2 text-[28px] font-bold leading-tight text-[#231F1D]"
                >
                  {selectedDetail.name}
                </h3>

                <p className="mt-3 text-[14px] leading-[1.7] text-[#57534E]">
                  {selectedDetail.description}
                </p>

                <div className="mt-5 border-t border-[#E7E3DC] pt-5">
                  <p className="text-[12px] font-semibold text-[#231F1D]">
                    Principais benefícios
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.6] text-[#57534E]">
                    {selectedDetail.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-[1.5px] w-3 bg-[#C5A46D] shrink-0"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E7E3DC] pt-4 text-[13px] sm:grid-cols-2">
                  <div>
                    <span className="block text-[#A6844E]">Indicação</span>
                    <span className="mt-0.5 block text-[#231F1D]">
                      {selectedDetail.indication}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#A6844E]">Manutenção</span>
                    <span className="mt-0.5 block tabular-nums text-[#231F1D]">
                      {selectedDetail.maintenance}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(selectedDetail.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C5A46D] px-6 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-[#191716] uppercase shadow-[0_8px_22px_rgba(197,164,109,0.35)] transition-colors hover:bg-[#D5B784] whitespace-nowrap"
                  >
                    <span>Agendar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const procName = selectedDetail.name;
                      setSelectedDetail(null);
                      onQuickBookProcedure(procName);
                    }}
                    className="min-h-[44px] cursor-pointer text-[13px] font-medium text-[#57534E] underline underline-offset-4 hover:text-[#231F1D]"
                  >
                    Escolher uma data
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

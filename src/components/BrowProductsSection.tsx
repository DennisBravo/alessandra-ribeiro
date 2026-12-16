import React from 'react';
import {
  BROW_PRODUCTS,
  BROW_PRODUCTS_SECTION,
  IMAGES,
  buildWhatsAppUrl,
} from '../data/brand';
import { ArchDivider, ResilientImage } from './EditorialPrimitives';

export const BrowProductsSection: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(BROW_PRODUCTS_SECTION.whatsappText);

  return (
    <section id="produtos" className="relative overflow-hidden bg-[#F4F3EF]">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          {/* Left seamless studio banner with eyebrow tools on matching bright off-white background */}
          <div className="relative h-[300px] bg-[#F4F3EF] sm:h-[380px] md:col-span-6 md:h-auto md:min-h-[600px]">
            <ResilientImage
              src={IMAGES.browProductsBanner}
              alt="Ferramentas e produtos profissionais de sobrancelhas: pinça dourada, tesoura de precisão, escovinha, pincel chanfrado, paquímetro, sérum, linha egípcia e henna em fundo claro"
              fallbackTitle="Produtos de Sobrancelhas"
              className="h-full w-full bg-[#F4F3EF]"
              imgClassName="h-full w-full object-cover object-[28%_50%] md:object-[20%_50%]"
            />
            {/* Seamless edge blend into the continuous off-white right column */}
            <div
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-[#F4F3EF] to-transparent md:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F4F3EF] to-transparent md:hidden"
              aria-hidden="true"
            />
          </div>

          {/* Right column: Airy continuous off-white canvas with title, divider, 01/02/03 list & pill CTA */}
          <div className="relative z-10 flex flex-col justify-center bg-[#F4F3EF] px-7 pt-6 pb-16 sm:px-12 md:col-span-6 md:px-12 md:py-20 lg:px-16 lg:py-24 xl:px-20">
            <div className="max-w-[470px]">
              <h2 className="font-display text-[clamp(2rem,3.3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#231F1D]">
                {BROW_PRODUCTS_SECTION.title}
              </h2>

              <ArchDivider tone="dark" className="mt-5 mb-7" />

              <p className="text-[15px] font-semibold leading-[1.6] text-[#231F1D]">
                {BROW_PRODUCTS_SECTION.lead}
              </p>

              <p className="mt-4 text-[14px] leading-[1.75] text-[#78716C]">
                {BROW_PRODUCTS_SECTION.intro}
              </p>

              <div className="mt-8 space-y-6">
                {BROW_PRODUCTS.map((item) => (
                  <div key={item.number} className="flex items-start gap-6">
                    <span className="font-display tabular-nums text-[22px] font-bold leading-snug text-[#231F1D] shrink-0">
                      {item.number}
                    </span>
                    <p className="text-[14px] leading-[1.65] text-[#78716C]">
                      <strong className="font-semibold text-[#231F1D]">{item.title}:</strong>{' '}
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#C5A46D] px-9 py-3.5 text-[12px] font-semibold tracking-[0.08em] text-[#191716] uppercase shadow-[0_10px_28px_rgba(197,164,109,0.36)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5B784] whitespace-nowrap sm:w-auto"
                >
                  {BROW_PRODUCTS_SECTION.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

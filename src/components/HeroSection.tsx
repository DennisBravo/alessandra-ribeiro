import React from 'react';
import { BRAND, IMAGES } from '../data/brand';
import { ArchDivider, ResilientImage } from './EditorialPrimitives';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#191716] text-white"
    >
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative flex flex-col lg:min-h-[90vh] lg:max-h-[820px] lg:flex-row lg:items-center">
          {/* Mobile (< lg): Clean unobstructed portrait on top, smoothly melting into the dark text area below */}
          <div className="relative h-[420px] w-full overflow-hidden bg-[#191716] sm:h-[500px] lg:hidden">
            <ResilientImage
              src={IMAGES.hero}
              alt="Alessandra Ribeiro, especialista em sobrancelhas, sorrindo com blazer vermelho e colar dourado"
              fallbackTitle={BRAND.name}
              loading="eager"
              className="h-full w-full bg-[#191716]"
              imgClassName="h-full w-full object-cover object-[50%_15%]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#191716]/75 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#191716] via-[#191716]/55 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Desktop (lg+): Alessandra Ribeiro in red blazer positioned cleanly in the right corner (Print 1) */}
          <div className="pointer-events-none absolute inset-0 hidden overflow-hidden bg-[#191716] lg:block">
            <div className="absolute inset-y-0 right-0 w-[56%]">
              <ResilientImage
                src={IMAGES.hero}
                alt="Alessandra Ribeiro, especialista em sobrancelhas, sorrindo com blazer vermelho e colar dourado"
                fallbackTitle={BRAND.name}
                loading="eager"
                className="h-full w-full bg-[#191716]"
                imgClassName="h-full w-full object-cover object-[62%_16%]"
              />
              {/* Smooth dark fade merging the left edge of the portrait into the dark cover */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#191716] via-[#191716]/30 to-transparent"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#191716]/60 to-transparent"
                aria-hidden="true"
              />
            </div>
            <div
              className="absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#191716] via-[#191716]/95 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Typographic block: clean below portrait on mobile, left-aligned on desktop */}
          <div className="relative z-10 mx-auto -mt-6 w-full max-w-[1200px] px-6 pb-16 lg:mt-0 lg:px-14 lg:py-24">
            <div className="max-w-[520px]">
              <h1 className="font-display text-[2.25rem] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[2.85rem] lg:text-[clamp(3rem,4.6vw,4.5rem)] lg:leading-[1.06]">
                Beleza, elegância
                <br />e harmonia em
                <br />
                cada detalhe.
              </h1>

              <ArchDivider tone="gold" className="mt-5 mb-5 lg:mt-7 lg:mb-7" />

              <p className="max-w-[440px] text-[14.5px] leading-[1.7] tracking-[0.01em] text-white/85 sm:text-[15px]">
                {BRAND.subtitle}
              </p>

              <div className="mt-8 lg:mt-10">
                <a
                  href="#procedimentos"
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#C5A46D] px-8 py-3.5 text-[12px] font-semibold tracking-[0.08em] text-[#191716] uppercase shadow-[0_10px_30px_rgba(197,164,109,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5B784] whitespace-nowrap shrink-0 sm:w-auto sm:px-10"
                >
                  Conheça os procedimentos
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

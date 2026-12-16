import React from 'react';
import { ABOUT_PILLARS, IMAGES } from '../data/brand';
import { ArchDivider, ResilientImage } from './EditorialPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="bg-[#F5F4F2]">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-stretch md:grid-cols-2">
          {/* Left 50%: Alessandra Ribeiro in white satin blouse and gold accessories */}
          <div className="relative h-[430px] sm:h-[500px] md:h-auto md:min-h-[620px]">
            <ResilientImage
              src={IMAGES.aboutPortrait}
              alt="Retrato elegante de Alessandra Ribeiro com blusa branca acetinada e acessórios dourados"
              fallbackTitle="Alessandra Ribeiro"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover object-[50%_14%]"
            />
          </div>

          {/* Right 50%: Airy off-white About block with 01 / 02 / 03 & pill CTA matching Screenshot 2 */}
          <div className="flex flex-col justify-center bg-[#F5F4F2] px-7 py-16 sm:px-12 md:px-12 md:py-20 lg:px-20 lg:py-24">
            <div className="max-w-[470px]">
              <h2 className="font-display text-[clamp(2rem,3.3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#231F1D]">
                Sobre Alessandra
              </h2>

              <ArchDivider tone="dark" className="mt-5 mb-7" />

              <p className="text-[15px] font-semibold leading-[1.6] text-[#231F1D]">
                Uma sobrancelha bem planejada não transforma apenas o olhar — ela valoriza a
                expressão e respeita seus traços.
              </p>

              <p className="mt-4 text-[14px] leading-[1.75] text-[#78716C]">
                Alessandra Ribeiro é especialista em sobrancelhas dedicada a valorizar a beleza
                individual por meio de técnicas personalizadas, precisão e olhar estratégico. Sua
                proposta respeita as características naturais de cada rosto para entregar
                resultados elegantes, equilibrados e autênticos.
              </p>

              {/* Numbered 01 / 02 / 03 list directly mirroring Screenshot 2 */}
              <div className="mt-8 space-y-6">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="flex items-start gap-6">
                    <span className="font-display tabular-nums text-[22px] font-bold leading-snug text-[#231F1D] shrink-0">
                      {pillar.number}
                    </span>
                    <p className="text-[14px] leading-[1.65] text-[#78716C]">
                      <strong className="font-semibold text-[#231F1D]">{pillar.title}:</strong>{' '}
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <a
                  href="#procedimentos"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#C5A46D] px-9 py-3.5 text-[12px] font-semibold tracking-[0.08em] text-[#191716] uppercase shadow-[0_10px_28px_rgba(197,164,109,0.36)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5B784] whitespace-nowrap shrink-0"
                >
                  Ver procedimentos
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

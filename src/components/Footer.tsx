import React from 'react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { ArchDivider } from './EditorialPrimitives';

export const Footer: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, Alessandra! Gostaria de agendar um horário.',
  );

  return (
    <footer className="bg-[#191716] text-[#E7E3DC]">
      <div className="mx-auto max-w-[1140px] px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <a
              href="#inicio"
              className="font-display text-[26px] font-bold tracking-tight text-white"
            >
              {BRAND.name}
            </a>
            <ArchDivider tone="gold" className="mt-4 mb-5" />
            <p className="max-w-[440px] text-[14px] leading-[1.75] text-white/75">
              {BRAND.closingStatement}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#DFC89F] uppercase">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
              <li>
                <a href="#sobre" className="transition-colors hover:text-white">
                  Sobre Alessandra
                </a>
              </li>
              <li>
                <a href="#especialidades" className="transition-colors hover:text-white">
                  Especialidades
                </a>
              </li>
              <li>
                <a href="#procedimentos" className="transition-colors hover:text-white">
                  Procedimentos
                </a>
              </li>
              <li>
                <a href="#produtos" className="transition-colors hover:text-white">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#localizacao" className="transition-colors hover:text-white">
                  Localização
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#DFC89F] uppercase">
              Contato
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Agendar pelo WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Instagram ({BRAND.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={BRAND.googleLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Localização no Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.role}
          </p>
          <p>
            Mapa integrado via Google Maps Platform (
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#DFC89F]/40 underline-offset-2 transition-colors hover:text-white"
            >
              Termos do Google Maps
            </a>
            ).
          </p>
        </div>
      </div>
    </footer>
  );
};

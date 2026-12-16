import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/brand';

interface HeaderProps {
  onSelectBooking: () => void;
}

const NAV_ITEMS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#procedimentos', label: 'Procedimentos' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#localizacao', label: 'Localização' },
];

export const Header: React.FC<HeaderProps> = ({ onSelectBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E7E3DC] bg-white/95 text-[#231F1D] backdrop-blur-md'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-6 md:h-20 lg:px-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#inicio"
          className={`font-display text-[20px] font-semibold tracking-tight transition-colors duration-200 whitespace-nowrap shrink-0 md:text-[22px] ${
            scrolled ? 'text-[#231F1D] hover:text-[#A6844E]' : 'text-white hover:text-[#DFC89F]'
          }`}
        >
          {BRAND.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                scrolled
                  ? 'text-[#57534E] hover:text-[#231F1D]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single pill CTA matching the screenshot buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSelectBooking}
            className="hidden cursor-pointer rounded-full bg-[#C5A46D] px-6 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-[#191716] uppercase shadow-[0_6px_20px_rgba(197,164,109,0.3)] transition-all duration-200 hover:bg-[#D5B784] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Agendar
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center md:hidden ${
              scrolled ? 'text-[#231F1D]' : 'text-white'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E7E3DC] bg-white px-6 py-5 text-[#231F1D] shadow-lg md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#E7E3DC]/70 text-[15px] font-medium text-[#231F1D] transition-colors hover:text-[#A6844E]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectBooking();
              }}
              className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-[#C5A46D] px-6 py-3 text-[13px] font-semibold tracking-[0.06em] text-[#191716] uppercase shadow-[0_8px_24px_rgba(197,164,109,0.35)]"
            >
              Agendar agora
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

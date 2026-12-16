import { buildWhatsAppUrl } from '../data/brand';

export const WhatsAppFloat: React.FC = () => {
  const href = buildWhatsAppUrl(
    'Olá, Alessandra! Vim pelo site e gostaria de agendar um horário.',
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Alessandra pelo WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2 lg:right-8 lg:bottom-8"
    >
      <span className="pointer-events-none hidden rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#231F1D] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">
        Agende pelo WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" aria-hidden="true" />
        <svg viewBox="0 0 32 32" className="relative h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.294.6 4.533 1.74 6.51L3 29l6.65-1.71A12.95 12.95 0 0 0 16.004 29C23.172 29 29 23.17 29 16S23.172 3 16.004 3Zm0 23.67c-2.03 0-4.02-.546-5.756-1.58l-.413-.245-3.946 1.015 1.053-3.846-.27-.395A10.62 10.62 0 0 1 5.33 16c0-5.886 4.79-10.67 10.674-10.67 5.882 0 10.67 4.784 10.67 10.67 0 5.884-4.788 10.67-10.67 10.67Zm5.85-7.99c-.32-.16-1.896-.935-2.19-1.042-.293-.107-.507-.16-.72.16-.214.32-.827 1.042-1.014 1.256-.187.213-.373.24-.693.08-.32-.16-1.352-.498-2.575-1.588-.952-.849-1.595-1.897-1.782-2.217-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.187.213-.32.32-.534.107-.213.053-.4-.027-.56-.08-.16-.72-1.735-.987-2.375-.26-.623-.524-.539-.72-.549l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.668 0 1.574 1.147 3.095 1.307 3.308.16.213 2.257 3.447 5.47 4.833.764.33 1.36.527 1.825.674.767.244 1.465.21 2.017.127.615-.092 1.896-.775 2.163-1.523.267-.747.267-1.388.187-1.522-.08-.133-.293-.213-.613-.373Z" />
        </svg>
      </span>
    </a>
  );
};

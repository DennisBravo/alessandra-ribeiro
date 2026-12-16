import React, { useCallback, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { ArchDivider } from './EditorialPrimitives';

const DEFAULT_STUDIO_CENTER = { lat: -23.561414, lng: -46.655881 };

interface LocatedPlace {
  name: string;
  address: string;
  position: { lat: number; lng: number };
}

interface InteractiveStudioMapProps {
  locatedPlace: LocatedPlace | null;
  onPlaceFound: (place: LocatedPlace | null) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  searchStatus: string;
  onSearchStatusChange: (status: string) => void;
}

const MapContentWithSearch: React.FC<InteractiveStudioMapProps> = ({
  locatedPlace,
  onPlaceFound,
  searchQuery,
  onSearchQueryChange,
  searchStatus,
  onSearchStatusChange,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [searching, setSearching] = useState(false);

  const activePosition = locatedPlace?.position ?? DEFAULT_STUDIO_CENTER;

  const handleSearchSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const trimmed = searchQuery.trim();
      if (!trimmed) {
        onSearchStatusChange('Digite um bairro, rua ou ponto de referência para visualizar no mapa.');
        return;
      }
      if (!placesLib) {
        onSearchStatusChange('Aguarde o carregamento do mapa e tente novamente.');
        return;
      }

      setSearching(true);
      onSearchStatusChange('');

      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: trimmed,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'pt-BR',
          region: 'BR',
          maxResultCount: 1,
        });

        const topPlace = places?.[0];
        if (!topPlace || !topPlace.location) {
          onSearchStatusChange('Nenhum local encontrado para essa busca. Tente outro endereço ou bairro.');
          return;
        }

        const nextPosition = {
          lat: topPlace.location.lat(),
          lng: topPlace.location.lng(),
        };

        const resolved: LocatedPlace = {
          name: topPlace.displayName || trimmed,
          address: topPlace.formattedAddress || 'Localização encontrada via Google Maps',
          position: nextPosition,
        };

        onPlaceFound(resolved);
        setInfoOpen(true);

        if (map) {
          map.panTo(nextPosition);
          map.setZoom(15);
        }
      } catch (error) {
        const errText = String(error);
        if (
          errText.includes('RESOURCE_EXHAUSTED') ||
          errText.includes('OVER_QUERY_LIMIT') ||
          errText.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onSearchStatusChange(
          'Não foi possível consultar este endereço agora. Você pode abrir a localização oficial diretamente no Google Maps.',
        );
      } finally {
        setSearching(false);
      }
    },
    [map, onPlaceFound, onSearchStatusChange, placesLib, searchQuery],
  );

  return (
    <div className="flex flex-col">
      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-col gap-2 border-b border-[#E7E3DC] bg-[#F5F4F2] p-4 sm:flex-row"
      >
        <label htmlFor="map-place-search" className="sr-only">
          Pesquisar bairro ou referência no mapa
        </label>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#A6844E]"
            aria-hidden="true"
          />
          <input
            id="map-place-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            placeholder="Pesquisar bairro ou referência para planejar sua chegada"
            className="min-h-[42px] w-full rounded-full border border-transparent bg-white pr-4 pl-10 text-[13px] text-[#231F1D] placeholder:text-[#78716C] focus:border-[#C5A46D] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={searching}
          className="min-h-[42px] cursor-pointer rounded-full bg-[#231F1D] px-6 text-[12px] font-semibold tracking-[0.06em] text-white uppercase transition-colors duration-200 hover:bg-[#A6844E] disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {searching ? 'Buscando...' : 'Localizar'}
        </button>
      </form>

      {searchStatus && (
        <p className="border-b border-[#E7E3DC] bg-[#F5F4F2] px-4 py-2.5 text-[12px] text-[#57534E]">
          {searchStatus}
        </p>
      )}

      <div className="h-[420px] w-full">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={DEFAULT_STUDIO_CENTER}
          defaultZoom={14}
          gestureHandling="cooperative"
          streetViewControl={false}
          mapTypeControl={false}
          className="h-full w-full"
        >
          <AdvancedMarker
            ref={markerRef}
            position={activePosition}
            title={locatedPlace?.name || 'Espaço Alessandra Ribeiro'}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#C5A46D"
              borderColor="#A6844E"
              glyphColor="#191716"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 font-sans text-[#231F1D]">
                <p className="font-display text-[16px] font-bold leading-tight text-[#231F1D]">
                  {locatedPlace ? locatedPlace.name : BRAND.name}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-[#57534E]">
                  {locatedPlace
                    ? locatedPlace.address
                    : 'Especialista em Sobrancelhas · Atendimento personalizado com hora marcada.'}
                </p>
                <a
                  href={BRAND.googleLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#A6844E] underline underline-offset-2"
                >
                  Abrir localização oficial
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
};

export const LocationSection: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [locatedPlace, setLocatedPlace] = useState<LocatedPlace | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchStatus, setSearchStatus] = useState('');

  const whatsappDirectionsHref = buildWhatsAppUrl(
    'Olá, Alessandra! Gostaria de receber a localização e orientações de chegada ao seu espaço.',
  );

  return (
    <section id="localizacao" className="border-t border-[#E7E3DC] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
        <div className="mx-auto max-w-[620px] text-center">
          <h2 className="font-display text-[clamp(2rem,3.3vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#231F1D]">
            Localização
          </h2>
          <ArchDivider tone="dark" align="center" className="mt-4 mb-5" />
          <p className="text-[14px] leading-[1.7] text-[#78716C]">
            Atendimento exclusivo com hora marcada em um ambiente preparado para o seu conforto e
            bem-estar.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left column: Studio arrival & channels */}
          <div className="flex flex-col justify-between border border-[#E7E3DC] bg-[#F5F4F2] p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-[22px] font-bold text-[#231F1D]">
                Espaço Alessandra Ribeiro
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#57534E]">
                Consulte a rota oficial diretamente pelo Google Maps ou fale pelo WhatsApp para
                receber todas as orientações de chegada.
              </p>

              <dl className="mt-7 space-y-5 border-t border-[#E7E3DC] pt-6 text-[14px]">
                <div>
                  <dt className="text-[12px] font-semibold text-[#A6844E]">Horário</dt>
                  <dd className="mt-1 tabular-nums text-[#231F1D]">
                    Terça a Sexta, 09h às 19h · Sábado, 09h às 16h
                  </dd>
                </div>

                <div>
                  <dt className="text-[12px] font-semibold text-[#A6844E]">Atendimento</dt>
                  <dd className="mt-1 text-[#231F1D]">
                    Individualizado e mediante agendamento prévio
                  </dd>
                </div>

                <div>
                  <dt className="text-[12px] font-semibold text-[#A6844E]">Instagram</dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#231F1D] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#A6844E]"
                    >
                      <span>{BRAND.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={BRAND.googleLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#C5A46D] px-6 py-3 text-[12px] font-semibold tracking-[0.06em] text-[#191716] uppercase shadow-[0_8px_24px_rgba(197,164,109,0.35)] transition-colors hover:bg-[#D5B784]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Abrir no Google Maps</span>
              </a>

              <a
                href={whatsappDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D6D3CD] bg-white px-5 py-2.5 text-[12px] font-semibold tracking-[0.05em] text-[#231F1D] uppercase transition-colors hover:border-[#C5A46D]"
              >
                Pedir rota no WhatsApp
              </a>
            </div>
          </div>

          {/* Right column: Interactive Google Map */}
          <div className="overflow-hidden border border-[#E7E3DC] bg-[#F5F4F2] lg:col-span-7">
            {apiKey ? (
              <APIProvider
                apiKey={apiKey}
                language="pt-BR"
                region="BR"
                libraries={['marker', 'places']}
              >
                <MapContentWithSearch
                  locatedPlace={locatedPlace}
                  onPlaceFound={setLocatedPlace}
                  searchQuery={searchQuery}
                  onSearchQueryChange={setSearchQuery}
                  searchStatus={searchStatus}
                  onSearchStatusChange={setSearchStatus}
                />
              </APIProvider>
            ) : (
              <div className="flex h-[460px] flex-col items-center justify-center p-8 text-center">
                <ArchDivider align="center" className="mb-4" />
                <p className="font-display text-[22px] font-bold text-[#231F1D]">
                  Localização do Espaço Alessandra Ribeiro
                </p>
                <p className="mt-2 max-w-[380px] text-[14px] leading-relaxed text-[#57534E]">
                  Acesse o link oficial no Google Maps para visualizar o endereço completo e traçar
                  sua rota.
                </p>
                <a
                  href={BRAND.googleLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#231F1D] px-6 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#A6844E]"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

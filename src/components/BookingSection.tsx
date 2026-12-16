import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy } from 'lucide-react';
import { IMAGES, PROCEDURES, buildWhatsAppUrl } from '../data/brand';
import { ResilientImage } from './EditorialPrimitives';

interface BookingSectionProps {
  preselectedProcedure: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedProcedure,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [procedure, setProcedure] = useState(
    preselectedProcedure || PROCEDURES[0].name,
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProcedure) {
      setProcedure(preselectedProcedure);
      setSubmitted(false);
    }
  }, [preselectedProcedure]);

  const formatReadableDate = (isoDate: string) => {
    if (!isoDate) return 'a combinar';
    const [year, month, day] = isoDate.split('-');
    if (!year || !month || !day) return isoDate;
    return `${day}/${month}/${year}`;
  };

  const composedMessage = `Olá, Alessandra! Meu nome é ${name.trim() || 'cliente'}. Gostaria de solicitar um horário para ${procedure} no dia ${formatReadableDate(preferredDate)}. Meu telefone: ${phone.trim()}.`;
  const whatsappHref = buildWhatsAppUrl(composedMessage);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');

    if (name.trim().length < 2) {
      setErrorMessage('Por favor, informe seu nome para personalizarmos o atendimento.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMessage('Informe um número de WhatsApp ou telefone válido com DDD.');
      return;
    }
    if (!preferredDate) {
      setErrorMessage('Selecione a data desejada para verificarmos a disponibilidade.');
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="agendamento"
      className="overflow-hidden border-y border-[#E7E3DC] bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          {/* Left column: Centered "Escolha uma data!" + stacked pill inputs directly mirroring Screenshot 4 */}
          <div className="flex flex-col items-center pt-16 pb-6 text-center md:col-span-6 md:py-20 lg:py-24">
            <div className="w-full max-w-[380px]">
              <h2 className="font-display text-[clamp(2.25rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#231F1D]">
                Escolha
                <br />
                uma data!
              </h2>

              <p className="mt-5 text-[14px] leading-[1.65] text-[#57534E]">
                Esperamos por você com atendimento personalizado de terça a sábado, das 09h às
                19h.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-3xl border border-[#C5A46D]/50 bg-[#F5F4F2] p-7 text-left shadow-sm">
                  <p className="text-[12px] font-semibold tracking-[0.04em] text-[#A6844E]">
                    Solicitação preparada
                  </p>
                  <h3 className="font-display mt-1 text-[22px] font-bold text-[#231F1D]">
                    Tudo pronto, {name.trim().split(' ')[0]}!
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#57534E]">
                    Seu pedido para <strong className="text-[#231F1D]">{procedure}</strong> em{' '}
                    <strong className="tabular-nums text-[#231F1D]">
                      {formatReadableDate(preferredDate)}
                    </strong>{' '}
                    está pronto para envio no WhatsApp.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#C5A46D] px-6 py-3 text-[12px] font-semibold tracking-[0.08em] text-[#191716] uppercase shadow-[0_10px_28px_rgba(197,164,109,0.4)] transition-colors hover:bg-[#D5B784]"
                    >
                      <span>Confirmar no WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E7E3DC] bg-white px-5 py-2 text-[12px] font-medium text-[#231F1D] transition-colors hover:border-[#C5A46D]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#A6844E]" aria-hidden="true" />
                          <span>Mensagem copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#78716C]" aria-hidden="true" />
                          <span>Copiar resumo da solicitação</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-1 cursor-pointer text-center text-[12px] font-medium text-[#78716C] underline underline-offset-4 hover:text-[#231F1D]"
                    >
                      Alterar dados do agendamento
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
                  <div>
                    <label htmlFor="booking-name" className="sr-only">
                      Nome completo
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nome completo"
                      className="min-h-[48px] w-full rounded-full border border-transparent bg-[#ECEAE6] px-6 py-3 text-[14px] text-[#231F1D] placeholder:text-[#78716C] transition-colors focus:border-[#C5A46D] focus:bg-[#FAF9F7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="sr-only">
                      Telefone ou WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Telefone / WhatsApp"
                      className="min-h-[48px] w-full rounded-full border border-transparent bg-[#ECEAE6] px-6 py-3 text-[14px] tabular-nums text-[#231F1D] placeholder:text-[#78716C] transition-colors focus:border-[#C5A46D] focus:bg-[#FAF9F7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-procedure" className="sr-only">
                      Procedimento desejado
                    </label>
                    <select
                      id="booking-procedure"
                      value={procedure}
                      onChange={(e) => setProcedure(e.target.value)}
                      className="min-h-[48px] w-full rounded-full border border-transparent bg-[#ECEAE6] px-6 py-3 text-[14px] text-[#231F1D] transition-colors focus:border-[#C5A46D] focus:bg-[#FAF9F7] focus:outline-none"
                    >
                      {PROCEDURES.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                      <option value="Avaliação personalizada de sobrancelhas">
                        Avaliação personalizada
                      </option>
                    </select>
                  </div>

                  <div className="relative">
                    <label htmlFor="booking-date" className="sr-only">
                      Escolher data
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="min-h-[48px] w-full rounded-full border border-transparent bg-[#ECEAE6] pr-11 pl-6 py-3 text-[14px] tabular-nums text-[#231F1D] transition-colors focus:border-[#C5A46D] focus:bg-[#FAF9F7] focus:outline-none"
                    />
                    <Calendar
                      className="pointer-events-none absolute top-1/2 right-5 h-4 w-4 -translate-y-1/2 text-[#78716C]"
                      aria-hidden="true"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-[#991B1B]/25 bg-[#FEF2F2] px-4 py-2.5 text-[13px] text-[#991B1B]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="pt-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-full bg-[#C5A46D] px-8 py-3.5 text-[12px] font-semibold tracking-[0.08em] text-[#191716] uppercase shadow-[0_10px_28px_rgba(197,164,109,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5B784]"
                    >
                      Solicitar agendamento
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right column: Alessandra's real white-background studio portrait seamlessly anchored to bottom (Print 4) */}
          <div className="relative flex justify-center md:col-span-6 md:justify-center">
            <div className="w-full max-w-[460px] pt-2 md:pt-8">
              <ResilientImage
                src={IMAGES.bookingPortrait}
                alt="Alessandra Ribeiro com blazer vermelho e notebook pronta para agendar seu atendimento"
                fallbackTitle="Alessandra Ribeiro"
                className="w-full bg-white"
                imgClassName="h-auto w-full object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

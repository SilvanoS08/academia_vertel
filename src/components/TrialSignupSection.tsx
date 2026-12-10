import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, MapPin, RotateCcw } from 'lucide-react';
import type { ClassSession, ModalityCategory } from '../data/gymData';

export interface TrialBooking {
  bookingCode: string;
  fullName: string;
  email: string;
  phone: string;
  modality: ModalityCategory;
  timePreference: string;
  planInterest: string;
  createdAt: string;
}

interface TrialSignupSectionProps {
  preselectedSession: ClassSession | null;
  preselectedPlanName: string;
  focusTrigger: number;
  onClearPreselectedSession: () => void;
}

const STORAGE_KEY = 'vertice_trial_booking_v1';

const DEFAULT_TIME_OPTIONS = [
  'Manhã · 06:00 ou 07:15 (Seg–Sex)',
  'Almoço · 12:15 (Seg–Sex)',
  'Noite · 17:30, 18:45 ou 20:00 (Seg–Sex)',
  'Sábado · 08:00 às 11:00',
];

function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function generateBookingCode(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `VRT-${randomNum}`;
}

export function TrialSignupSection({
  preselectedSession,
  preselectedPlanName,
  focusTrigger,
  onClearPreselectedSession,
}: TrialSignupSectionProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [modality, setModality] = useState<ModalityCategory>('Força');
  const [timePreference, setTimePreference] = useState(DEFAULT_TIME_OPTIONS[0]);
  const [planInterest, setPlanInterest] = useState('Ainda avaliando');

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
  }>({});

  const [confirmedBooking, setConfirmedBooking] = useState<TrialBooking | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as TrialBooking) : null;
    } catch {
      return null;
    }
  });

  // Sync preselected class session from ScheduleSection
  useEffect(() => {
    if (preselectedSession) {
      setModality(preselectedSession.category);
      const formattedSession = `${preselectedSession.day} · ${preselectedSession.time} — ${preselectedSession.title}`;
      setTimePreference(formattedSession);
      setConfirmedBooking(null);
    }
  }, [preselectedSession]);

  // Sync preselected plan from PricingSection
  useEffect(() => {
    if (preselectedPlanName) {
      setPlanInterest(preselectedPlanName);
      setConfirmedBooking(null);
    }
  }, [preselectedPlanName]);

  // Focus name input when CTA directs user here
  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const specificSessionLabel = preselectedSession
    ? `${preselectedSession.day} · ${preselectedSession.time} — ${preselectedSession.title}`
    : null;

  const timeOptions = specificSessionLabel
    ? [specificSessionLabel, ...DEFAULT_TIME_OPTIONS]
    : DEFAULT_TIME_OPTIONS;

  function validate(): boolean {
    const nextErrors: { fullName?: string; email?: string; phone?: string } = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Informe seu nome completo (mínimo 3 caracteres).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Digite um e-mail válido para enviarmos o passe de acesso.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      nextErrors.phone = 'Informe um WhatsApp ou telefone com DDD (10 ou 11 dígitos).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const booking: TrialBooking = {
      bookingCode: generateBookingCode(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      modality,
      timePreference,
      planInterest,
      createdAt: new Date().toLocaleDateString('pt-BR'),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Ignore storage quota issues in restricted environments
    }

    setConfirmedBooking(booking);
  }

  function handleResetBooking() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setConfirmedBooking(null);
    onClearPreselectedSession();
  }

  return (
    <section id="experimental" className="border-b border-white/10 bg-[#0F1116] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Concrete Trial Experience Breakdown */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#C8F135] uppercase">
                Aula experimental gratuita
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-5xl">
                Conheça o espaço e treine uma sessão completa sem custo.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B5BAC4] sm:text-base">
                Cadastro em menos de um minuto. Você escolhe a modalidade e o horário e recebe seu passe de acesso imediato para a semana inaugural.
              </p>

              <ol className="mt-8 space-y-5 border-t border-white/10 pt-7">
                <li className="flex gap-4">
                  <span className="font-mono-tabular text-sm font-medium text-[#C8F135]">01.</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F4F5F7]">
                      Recepção 15 minutos antes
                    </h3>
                    <p className="mt-0.5 text-sm text-[#9CA3AF]">
                      Check-in rápido, entrega de toalha e tour pelas estações olímpicas e vestiários.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono-tabular text-sm font-medium text-[#C8F135]">02.</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F4F5F7]">
                      Triagem técnica de movimento
                    </h3>
                    <p className="mt-0.5 text-sm text-[#9CA3AF]">
                      Nosso coach ajusta cargas e variações ao seu histórico antes do início da turma.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono-tabular text-sm font-medium text-[#C8F135]">03.</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F4F5F7]">
                      Condição de lançamento garantida
                    </h3>
                    <p className="mt-0.5 text-sm text-[#9CA3AF]">
                      Ao concluir a experimental, você garante isenção da taxa de adesão se optar por assinar.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-6 text-xs text-[#9CA3AF]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F135]" aria-hidden="true" />
              <span>
                Rua dos Pinheiros, 842 — a 350 m do Metrô Fradique Coutinho. Estacionamento conveniado no subsolo.
              </span>
            </div>
          </div>

          {/* Right Column: Quick Form or Confirmed Pass */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#14171E] p-6 sm:p-8 lg:p-10">
              {confirmedBooking ? (
                <div aria-live="polite">
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8F135] uppercase tracking-wider">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Reserva confirmada
                      </div>
                      <h3 className="mt-2 font-display text-3xl font-bold text-[#F4F5F7]">
                        Passe de Aula Experimental
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="block text-xs text-[#8D939E]">Código</span>
                      <span className="font-mono-tabular text-lg font-semibold text-[#F4F5F7]">
                        {confirmedBooking.bookingCode}
                      </span>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#8D939E]">Atleta</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F4F5F7]">
                        {confirmedBooking.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8D939E]">Contato</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F4F5F7]">
                        {confirmedBooking.phone} <span aria-hidden="true">·</span>{' '}
                        {confirmedBooking.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8D939E]">Modalidade escolhida</dt>
                      <dd className="mt-1 text-sm font-medium text-[#C8F135]">
                        {confirmedBooking.modality}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8D939E]">Turma / Janela preferida</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F4F5F7]">
                        {confirmedBooking.timePreference}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8D939E]">Plano de interesse</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F4F5F7]">
                        {confirmedBooking.planInterest}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8D939E]">Local</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F4F5F7]">
                        Rua dos Pinheiros, 842 — São Paulo
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#9CA3AF]">
                      Apresente o código{' '}
                      <strong className="font-mono-tabular text-[#F4F5F7]">
                        {confirmedBooking.bookingCode}
                      </strong>{' '}
                      na recepção. Chegue 15 minutos antes.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetBooking}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F5F7] hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Alterar agendamento
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-col gap-1 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F5F7] sm:text-3xl">
                        Agende sua aula experimental
                      </h3>
                      <p className="mt-1 text-xs text-[#9CA3AF]">
                        Sem cartão de crédito. Vagas confirmadas na hora.
                      </p>
                    </div>
                    {preselectedSession && (
                      <button
                        type="button"
                        onClick={onClearPreselectedSession}
                        className="self-start text-xs text-[#C8F135] underline underline-offset-4 hover:text-[#DDF874] cursor-pointer sm:self-auto"
                      >
                        Limpar turma selecionada
                      </button>
                    )}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="trial-name"
                        className="block text-xs font-medium text-[#D1D5DB]"
                      >
                        Nome completo
                      </label>
                      <input
                        ref={nameInputRef}
                        id="trial-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Ex.: Mariana Oliveira"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'trial-name-error' : undefined}
                        className={`mt-1.5 block min-h-[46px] w-full rounded-lg border bg-[#0C0D10] px-3.5 py-2.5 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? 'border-red-400 focus:ring-red-400/40'
                            : 'border-white/15 focus:border-[#C8F135] focus:ring-[#C8F135]/30'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="trial-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="trial-email"
                        className="block text-xs font-medium text-[#D1D5DB]"
                      >
                        E-mail
                      </label>
                      <input
                        id="trial-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="voce@exemplo.com.br"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'trial-email-error' : undefined}
                        className={`mt-1.5 block min-h-[46px] w-full rounded-lg border bg-[#0C0D10] px-3.5 py-2.5 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-400/40'
                            : 'border-white/15 focus:border-[#C8F135] focus:ring-[#C8F135]/30'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="trial-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* WhatsApp / Phone */}
                    <div>
                      <label
                        htmlFor="trial-phone"
                        className="block text-xs font-medium text-[#D1D5DB]"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="trial-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="(11) 99999-9999"
                        value={phone}
                        onChange={(e) => {
                          setPhone(formatBrazilianPhone(e.target.value));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'trial-phone-error' : undefined}
                        className={`mt-1.5 block min-h-[46px] w-full rounded-lg border bg-[#0C0D10] px-3.5 py-2.5 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] tabular-nums focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:ring-red-400/40'
                            : 'border-white/15 focus:border-[#C8F135] focus:ring-[#C8F135]/30'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="trial-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Modality */}
                    <div>
                      <label
                        htmlFor="trial-modality"
                        className="block text-xs font-medium text-[#D1D5DB]"
                      >
                        Modalidade de interesse
                      </label>
                      <select
                        id="trial-modality"
                        name="modality"
                        value={modality}
                        onChange={(e) => setModality(e.target.value as ModalityCategory)}
                        className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0C0D10] px-3.5 py-2.5 text-sm text-[#F4F5F7] focus:border-[#C8F135] focus:outline-none focus:ring-2 focus:ring-[#C8F135]/30"
                      >
                        <option value="Força">Força &amp; Levantamento</option>
                        <option value="Condicionamento">Condicionamento Metabólico</option>
                        <option value="Mobilidade">Mobilidade &amp; Recuperação</option>
                      </select>
                    </div>

                    {/* Plan Interest */}
                    <div>
                      <label
                        htmlFor="trial-plan"
                        className="block text-xs font-medium text-[#D1D5DB]"
                      >
                        Plano de interesse
                      </label>
                      <select
                        id="trial-plan"
                        name="planInterest"
                        value={planInterest}
                        onChange={(e) => setPlanInterest(e.target.value)}
                        className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0C0D10] px-3.5 py-2.5 text-sm text-[#F4F5F7] focus:border-[#C8F135] focus:outline-none focus:ring-2 focus:ring-[#C8F135]/30"
                      >
                        <option value="Ainda avaliando">Ainda avaliando após a aula</option>
                        <option value="Essencial">Essencial (3x por semana)</option>
                        <option value="Performance">Performance (Ilimitado)</option>
                        <option value="Fundador">Fundador (Lote de lançamento)</option>
                      </select>
                    </div>

                    {/* Time Slot */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="trial-time"
                        className="block text-xs font-medium text-[#D1D5DB]"
                      >
                        Horário preferido
                      </label>
                      <select
                        id="trial-time"
                        name="timePreference"
                        value={timePreference}
                        onChange={(e) => setTimePreference(e.target.value)}
                        className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0C0D10] px-3.5 py-2.5 text-sm text-[#F4F5F7] focus:border-[#C8F135] focus:outline-none focus:ring-2 focus:ring-[#C8F135]/30"
                      >
                        {timeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#8D939E]">
                      Seus dados são usados apenas para confirmar sua vaga na recepção.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#C8F135] px-6 py-3 text-sm font-semibold text-[#0C0D10] hover:bg-[#D6F75C] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135]"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      Confirmar Aula Gratuita
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

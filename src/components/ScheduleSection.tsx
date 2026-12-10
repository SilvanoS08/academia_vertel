import { ArrowRight, Clock } from 'lucide-react';
import {
  DAYS_ORDER,
  WEEKLY_SCHEDULE,
  type ClassSession,
  type DayKey,
  type ModalityCategory,
} from '../data/gymData';

interface ScheduleSectionProps {
  selectedDay: DayKey;
  onSelectDay: (day: DayKey) => void;
  selectedCategory: ModalityCategory | 'Todas';
  onSelectCategory: (category: ModalityCategory | 'Todas') => void;
  onReserveSession: (session: ClassSession) => void;
}

const CATEGORIES: (ModalityCategory | 'Todas')[] = [
  'Todas',
  'Força',
  'Condicionamento',
  'Mobilidade',
];

export function ScheduleSection({
  selectedDay,
  onSelectDay,
  selectedCategory,
  onSelectCategory,
  onReserveSession,
}: ScheduleSectionProps) {
  const activeDayMeta = DAYS_ORDER.find((d) => d.key === selectedDay);

  const filteredSessions = WEEKLY_SCHEDULE.filter((session) => {
    const matchDay = session.day === selectedDay;
    const matchCategory = selectedCategory === 'Todas' || session.category === selectedCategory;
    return matchDay && matchCategory;
  });

  return (
    <section id="horarios" className="border-b border-white/10 bg-[#0F1116] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#A1A6B0] uppercase">
              Grade semanal de lançamento
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-5xl">
              Horários pensados para treinar antes ou depois do expediente.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A6B0]">
            Escolha o dia e clique em qualquer turma abaixo para preencher automaticamente sua aula experimental gratuita.
          </p>
        </div>

        {/* Interactive Filters Bar */}
        <div className="mt-10 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Day Tabs */}
          <div
            role="tablist"
            aria-label="Dias da semana"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#161920] p-1.5 border border-white/10"
          >
            {DAYS_ORDER.map((day) => {
              const isActive = day.key === selectedDay;
              return (
                <button
                  key={day.key}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onSelectDay(day.key)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8F135] ${
                    isActive
                      ? 'bg-[#C8F135] text-[#0C0D10] font-semibold'
                      : 'text-[#A1A6B0] hover:text-[#F4F5F7] hover:bg-white/5'
                  }`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>

          {/* Modality Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filtrar por modalidade"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#161920] p-1.5 border border-white/10"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8F135] sm:text-sm ${
                    isActive
                      ? 'bg-white text-[#0C0D10] font-semibold'
                      : 'text-[#A1A6B0] hover:text-[#F4F5F7] hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Context Header */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#A1A6B0]">
          <span>
            {activeDayMeta?.fullName} <span aria-hidden="true" className="mx-1.5 text-white/30">·</span>{' '}
            <span className="tabular-nums">{filteredSessions.length}</span> aulas disponíveis
          </span>
          <span className="hidden sm:inline">Vagas limitadas a 14 atletas por horário</span>
        </div>

        {/* Schedule List */}
        {filteredSessions.length === 0 ? (
          <div className="mt-6 rounded-xl border border-white/10 bg-[#13151B] px-6 py-12 text-center">
            <p className="text-base font-medium text-[#F4F5F7]">
              Nenhuma aula de {selectedCategory} programada para {activeDayMeta?.fullName}.
            </p>
            <p className="mt-1 text-sm text-[#8D939E]">
              Selecione outro dia da semana ou visualize todas as modalidades.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('Todas')}
              className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#F4F5F7] hover:bg-white/5 cursor-pointer"
            >
              Mostrar todas as modalidades
            </button>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#13151B]">
            {filteredSessions.map((session) => {
              const lowSpots = session.spotsLeft <= 2;
              return (
                <div
                  key={session.id}
                  className="grid grid-cols-1 items-center gap-4 px-5 py-5 transition-colors duration-150 hover:bg-white/[0.025] md:grid-cols-12 md:px-6"
                >
                  {/* Time & Duration */}
                  <div className="flex items-baseline gap-3 md:col-span-2 md:flex-col md:gap-0.5">
                    <span className="font-mono-tabular text-2xl font-medium text-[#F4F5F7]">
                      {session.time}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#8D939E] tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {session.duration}
                    </span>
                  </div>

                  {/* Title & Unboxed Metadata */}
                  <div className="md:col-span-6">
                    <h3 className="text-base font-semibold text-[#F4F5F7] sm:text-lg">
                      {session.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A6B0]">
                      <span className="text-[#D1D5DB]">{session.category}</span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span>Coach {session.coach}</span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span>{session.studio}</span>
                    </div>
                  </div>

                  {/* Explicit Spot Status (never hue-only) */}
                  <div className="md:col-span-2 md:text-right">
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        lowSpots ? 'text-[#FBBF24]' : 'text-[#A1A6B0]'
                      }`}
                    >
                      {lowSpots
                        ? `Últimas ${session.spotsLeft} ${session.spotsLeft === 1 ? 'vaga' : 'vagas'}`
                        : `${session.spotsLeft} vagas abertas`}
                    </span>
                  </div>

                  {/* Single-Line Action */}
                  <div className="md:col-span-2 md:flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => onReserveSession(session)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-[#F4F5F7] hover:border-[#C8F135] hover:bg-[#C8F135] hover:text-[#0C0D10] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer md:w-auto focus-visible:outline-2 focus-visible:outline-[#C8F135]"
                    >
                      Reservar aula
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

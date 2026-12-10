import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, LAUNCH_METRICS } from '../data/gymData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onBookTrial: () => void;
  onJumpToSchedule: () => void;
}

export function HeroSection({ onBookTrial, onJumpToSchedule }: HeroSectionProps) {
  return (
    <section className="border-b border-white/10 bg-[#0C0D10]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        {/* 2-Column Hero Split with balanced stretch */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              {/* Quiet unboxed kicker metadata */}
              <p className="mb-4 text-xs font-medium tracking-wider text-[#A1A6B0] uppercase">
                Pinheiros, São Paulo <span aria-hidden="true" className="mx-1.5 text-white/30">·</span>{' '}
                Inauguração Janeiro 2027 <span aria-hidden="true" className="mx-1.5 text-white/30">·</span>{' '}
                Pré-venda aberta
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#F4F5F7] leading-[1.02]"
                style={{ fontSize: 'clamp(2.65rem, 4.6vw, 4.35rem)' }}
              >
                Força estruturada. Condicionamento real em turmas de até 14 atletas.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B5BAC4] sm:text-lg">
                Um clube de treinamento projetado em concreto e aço para quem leva consistência a sério: estações olímpicas calibradas, programação semanal progressiva e acompanhamento técnico do aquecimento ao último bloco.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookTrial}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#C8F135] px-6 py-3 text-sm font-semibold text-[#0C0D10] hover:bg-[#D6F75C] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135]"
              >
                Agendar Aula Experimental Gratuita
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToSchedule}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#F4F5F7] hover:border-white/30 hover:bg-white/5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135]"
              >
                Ver Grade de Horários
              </button>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-xl border border-white/10">
              <EditorialImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]"
                fallbackTitle="VÉRTICE PINHEIROS"
              />
              {/* Subtle bottom scrim for caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0C0D10]/90 via-[#0C0D10]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs text-[#D1D5DB]">
                <span>Rua dos Pinheiros, 842</span>
                <span aria-hidden="true" className="text-white/30">/</span>
                <span>16 estações olímpicas &amp; baia metabólica</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Launch KPI Strip below the hero split */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {LAUNCH_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#121419] px-5 py-5">
              <div className="font-display text-3xl font-bold tracking-tight text-[#F4F5F7] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-[#E2E5EB]">{metric.label}</div>
              <div className="mt-0.5 text-xs text-[#8D939E]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

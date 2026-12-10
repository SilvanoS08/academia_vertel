import { ArrowUpRight } from 'lucide-react';
import { MODALITIES, TESTIMONIALS, type ModalityCategory } from '../data/gymData';
import { EditorialImage } from './EditorialImage';

interface ModalitiesSectionProps {
  onSelectModalityFilter: (category: ModalityCategory) => void;
}

export function ModalitiesSection({ onSelectModalityFilter }: ModalitiesSectionProps) {
  return (
    <section id="modalidades" className="border-b border-white/10 bg-[#0C0D10] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#A1A6B0] uppercase">
              Metodologia de treino
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-5xl">
              Três pilares complementares para evoluir carga, fôlego e longevidade articular.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A6B0]">
            Cada aula segue ciclos de 8 semanas com progressão registrada, evitando treinos aleatórios e sobrecarga sem técnica.
          </p>
        </div>

        {/* Asymmetric editorial grid: First item spans full width on lg as focal modality, next two sit side by side */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {MODALITIES.map((item, idx) => {
            const isLead = idx === 0;
            return (
              <article
                key={item.id}
                className={`group overflow-hidden rounded-xl border border-white/10 bg-[#13151B] transition-colors duration-150 hover:border-white/20 ${
                  isLead ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12' : 'lg:col-span-6 flex flex-col'
                }`}
              >
                <div className={isLead ? 'lg:col-span-7' : ''}>
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClass={isLead ? 'aspect-[16/10] lg:h-full' : 'aspect-[4/3]'}
                    fallbackTitle={item.title}
                  />
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isLead ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A1A6B0]">
                      <span className="font-mono-tabular text-[#C8F135]">{item.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.capacity}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F5F7] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#B5BAC4] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#8D939E]">{item.equipment}</span>
                    <button
                      type="button"
                      onClick={() => onSelectModalityFilter(item.category)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8F135] hover:text-[#DDF874] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135]"
                    >
                      Ver horários
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Adjacent Proof & Facility Specs (#estrutura) */}
        <div id="estrutura" className="mt-16 border-t border-white/10 pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#A1A6B0] uppercase">
                Resultados do grupo piloto
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl">
                Estrutura projetada para zero espera entre séries.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B5BAC4] sm:text-base">
                Antes da abertura oficial em Pinheiros, 36 atletas testaram nossos ciclos de força e condicionamento por 10 semanas.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                <div>
                  <dt className="text-xs text-[#8D939E]">Estações por atleta</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-[#F4F5F7] tabular-nums">
                    1 : 1
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8D939E]">Vestiário &amp; Sauna</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-[#F4F5F7]">
                    Inclusos
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8D939E]">Ar-condicionado &amp; Filtragem</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-[#F4F5F7] tabular-nums">
                    HEPA 100%
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8D939E]">Estacionamento &amp; Bicicletário</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-[#F4F5F7]">
                    No local
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13151B] p-6 sm:p-7"
                >
                  <div>
                    <div className="text-xs font-medium text-[#C8F135] tabular-nums">
                      {item.outcome}
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#E2E5EB] sm:text-base">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <div className="text-sm font-semibold text-[#F4F5F7]">{item.name}</div>
                    <div className="mt-0.5 text-xs text-[#8D939E]">{item.role}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

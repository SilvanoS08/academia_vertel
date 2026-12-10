import { Check } from 'lucide-react';
import { MEMBERSHIP_PLANS, type MembershipPlan } from '../data/gymData';

interface PricingSectionProps {
  billingCycle: 'monthly' | 'annual';
  onChangeBillingCycle: (cycle: 'monthly' | 'annual') => void;
  onSelectPlan: (plan: MembershipPlan) => void;
}

export function PricingSection({
  billingCycle,
  onChangeBillingCycle,
  onSelectPlan,
}: PricingSectionProps) {
  return (
    <section id="planos" className="border-b border-white/10 bg-[#0C0D10] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#A1A6B0] uppercase">
              Planos de assinatura · Pré-venda
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-5xl">
              Valores transparentes e zero taxa de matrícula no lançamento.
            </h2>
          </div>

          {/* Segmented Billing Control */}
          <div
            role="group"
            aria-label="Periodicidade de cobrança"
            className="inline-flex self-start rounded-lg border border-white/10 bg-[#15171C] p-1.5 md:self-auto"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'monthly'}
              onClick={() => onChangeBillingCycle('monthly')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8F135] ${
                billingCycle === 'monthly'
                  ? 'bg-white text-[#0C0D10] font-semibold'
                  : 'text-[#A1A6B0] hover:text-[#F4F5F7]'
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              aria-pressed={billingCycle === 'annual'}
              onClick={() => onChangeBillingCycle('annual')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8F135] ${
                billingCycle === 'annual'
                  ? 'bg-[#C8F135] text-[#0C0D10] font-semibold'
                  : 'text-[#A1A6B0] hover:text-[#F4F5F7]'
              }`}
            >
              Anual · 15% off
            </button>
          </div>
        </div>

        {/* 3 Plan Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price =
              billingCycle === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const annualSavings = (plan.monthlyPrice - plan.annualMonthlyPrice) * 12;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-6 sm:p-8 ${
                  plan.featured
                    ? 'border-[#C8F135]/60 bg-[#151820]'
                    : 'border-white/10 bg-[#121419]'
                }`}
              >
                <div>
                  <div className="text-xs font-medium text-[#C8F135]">{plan.kicker}</div>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F7]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A6B0]">{plan.description}</p>

                  {/* Price Block */}
                  <div className="mt-6 border-y border-white/10 py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-medium text-[#A1A6B0]">R$</span>
                      <span className="font-display text-5xl font-bold tracking-tight text-[#F4F5F7] tabular-nums">
                        {price}
                      </span>
                      <span className="text-sm text-[#8D939E]">/mês</span>
                    </div>
                    <div className="mt-1.5 text-xs text-[#8D939E] tabular-nums">
                      {billingCycle === 'annual'
                        ? `Economia de R$ ${annualSavings}/ano no ciclo anual`
                        : `Ou R$ ${plan.annualMonthlyPrice}/mês no plano anual`}
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#D1D5DB]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F135]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135] ${
                      plan.featured
                        ? 'bg-[#C8F135] text-[#0C0D10] hover:bg-[#D6F75C]'
                        : 'border border-white/15 bg-white/[0.04] text-[#F4F5F7] hover:bg-white/10'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#8D939E]">
          A cobrança só inicia na data de abertura oficial em Janeiro de 2027. Cancelamento sem multa nos primeiros 14 dias.
        </p>
      </div>
    </section>
  );
}

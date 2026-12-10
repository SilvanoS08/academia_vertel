import { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ModalitiesSection } from './components/ModalitiesSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ScheduleSection } from './components/ScheduleSection';
import { TrialSignupSection } from './components/TrialSignupSection';
import type {
  ClassSession,
  DayKey,
  MembershipPlan,
  ModalityCategory,
} from './data/gymData';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Seg');
  const [selectedCategory, setSelectedCategory] = useState<ModalityCategory | 'Todas'>('Todas');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const [preselectedSession, setPreselectedSession] = useState<ClassSession | null>(null);
  const [preselectedPlanName, setPreselectedPlanName] = useState<string>('');
  const [focusTrigger, setFocusTrigger] = useState<number>(0);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleBookTrialClick() {
    scrollToSection('experimental');
    setFocusTrigger((prev) => prev + 1);
  }

  function handleJumpToSchedule() {
    scrollToSection('horarios');
  }

  function handleSelectModalityFilter(category: ModalityCategory) {
    setSelectedCategory(category);
    scrollToSection('horarios');
  }

  function handleReserveSession(session: ClassSession) {
    setPreselectedSession(session);
    scrollToSection('experimental');
    setFocusTrigger((prev) => prev + 1);
  }

  function handleSelectPlan(plan: MembershipPlan) {
    setPreselectedPlanName(plan.name);
    scrollToSection('experimental');
    setFocusTrigger((prev) => prev + 1);
  }

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#F4F5F7]">
      <Navbar onBookTrial={handleBookTrialClick} />

      <main>
        <HeroSection
          onBookTrial={handleBookTrialClick}
          onJumpToSchedule={handleJumpToSchedule}
        />

        <ModalitiesSection onSelectModalityFilter={handleSelectModalityFilter} />

        <ScheduleSection
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onReserveSession={handleReserveSession}
        />

        <PricingSection
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          onSelectPlan={handleSelectPlan}
        />

        <TrialSignupSection
          preselectedSession={preselectedSession}
          preselectedPlanName={preselectedPlanName}
          focusTrigger={focusTrigger}
          onClearPreselectedSession={() => setPreselectedSession(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
